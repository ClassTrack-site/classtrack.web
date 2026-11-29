import React from 'react';
import {
  Badge,
  Button,
  Card,
  InsetGroup,
  InsetItem,
  SegmentedControl,
  Select,
} from '@/shared/components/ui';
import { Clock, Plus, Calendar, Loader2, Trash2, CheckCircle2 } from 'lucide-react';
import { useSchedulesMatrix } from '../hooks/useSchedulesMatrix';
import { CreateScheduleSheet } from '../components/CreateScheduleSheet';

const DAY_OPTIONS = [
  { value: 1, label: 'Lun' },
  { value: 2, label: 'Mar' },
  { value: 3, label: 'Mié' },
  { value: 4, label: 'Jue' },
  { value: 5, label: 'Vie' },
  { value: 6, label: 'Sáb' },
] as const;

export const SchedulesMatrixPage: React.FC = () => {
  const {
    isSchoolAdmin,
    dayNumber,
    setDayNumber,
    groupFilter,
    setGroupFilter,
    classroomFilter,
    setClassroomFilter,
    teacherFilter,
    setTeacherFilter,
    schedules,
    groups,
    classrooms,
    teachers,
    isLoading,
    error,
    toastMsg,
    isCreateOpen,
    setIsCreateOpen,
    selectedGroupForCreate,
    groupAssignments,
    isLoadingAssignments,
    createForm,
    setCreateForm,
    isSubmitting,
    modalError,
    fetchSchedules,
    handleGroupChangeForCreate,
    handleOpenCreate,
    handleCreateSchedule,
    handleDeleteSchedule,
  } = useSchedulesMatrix();

  const dayLabel = DAY_OPTIONS.find((d) => d.value === dayNumber)?.label || `Día ${dayNumber}`;

  return (
    <div className="space-y-5 max-w-2xl md:max-w-5xl mx-auto pb-12">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Horarios Semanales</h1>
          <p className="text-xs text-slate-500 font-medium">
            Matriz horaria institucional • Prevención de choques de docente, aula, grupo y aforo
          </p>
        </div>
        {isSchoolAdmin && (
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={handleOpenCreate}
          >
            Asignar
          </Button>
        )}
      </div>

      {toastMsg && (
        <Card className="p-3.5 bg-emerald-50 border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span className="font-semibold">{toastMsg}</span>
        </Card>
      )}

      <SegmentedControl
        options={[...DAY_OPTIONS]}
        value={dayNumber}
        onChange={(val) => setDayNumber(Number(val))}
      />

      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select
            label="Filtrar por Grupo"
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            options={[
              { value: '', label: 'Todos los grupos' },
              ...groups.map((g) => ({ value: g.id, label: g.name })),
            ]}
          />
          <Select
            label="Filtrar por Aula"
            value={classroomFilter}
            onChange={(e) => setClassroomFilter(e.target.value)}
            options={[
              { value: '', label: 'Todas las aulas' },
              ...classrooms.map((c) => ({ value: c.id, label: `${c.name} (Cap: ${c.capacity})` })),
            ]}
          />
          {isSchoolAdmin && (
            <Select
              label="Filtrar por Docente"
              value={teacherFilter}
              onChange={(e) => setTeacherFilter(e.target.value)}
              options={[
                { value: '', label: 'Todos los docentes' },
                ...teachers.map((t) => ({ value: t.id, label: `${t.firstName} ${t.lastName}` })),
              ]}
            />
          )}
        </div>
      </Card>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[250px] gap-2">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Cargando malla de horarios...</p>
        </div>
      ) : error ? (
        <Card className="p-6 text-center space-y-2">
          <p className="text-sm text-rose-600 font-medium">{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void fetchSchedules()}>
            Reintentar
          </Button>
        </Card>
      ) : schedules.length > 0 ? (
        <InsetGroup title={`Clases programadas (${dayLabel}) • ${schedules.length} franjas`}>
          {schedules.map((s) => (
            <InsetItem
              key={s.id}
              title={`${s.subjectName} • ${s.groupName}`}
              subtitle={`${s.startTime.slice(0, 5)} - ${s.endTime.slice(0, 5)} • ${s.classroomName} (Cap. ${s.classroomCapacity}) • Prof. ${s.teacherFirstName} ${s.teacherLastName} • Desde ${String(s.validFrom).slice(0, 10)}${s.validTo ? ` hasta ${String(s.validTo).slice(0, 10)}` : ''}`}
              icon={<Clock className="h-4 w-4" />}
              trailing={
                <div className="flex items-center gap-2">
                  <Badge variant={s.isActive ? 'present' : 'neutral'} size="sm">
                    {s.isActive ? 'Activo' : 'Inactivo'}
                  </Badge>
                  {isSchoolAdmin && (
                    <Button
                      size="sm"
                      variant="ghost"
                      title="Desactivar franja horaria"
                      aria-label={`Desactivar franja horaria de ${s.subjectName} ${s.groupName}`}
                      onClick={() => void handleDeleteSchedule(s)}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                    </Button>
                  )}
                </div>
              }
            />
          ))}
        </InsetGroup>
      ) : (
        <div className="p-8 text-center bg-white rounded-3xl border border-black/[0.04]">
          <Calendar className="h-8 w-8 mx-auto text-slate-300 mb-2" />
          <p className="text-sm font-semibold text-slate-600">
            No hay clases programadas para los filtros actuales.
          </p>
          {isSchoolAdmin && (
            <p className="text-xs text-slate-400 mt-1">
              Usa el botón &quot;Asignar&quot; para crear una franja horaria con validación de conflictos.
            </p>
          )}
        </div>
      )}

      <CreateScheduleSheet
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        groups={groups}
        classrooms={classrooms}
        selectedGroupId={selectedGroupForCreate}
        onGroupChange={(nextId) => void handleGroupChangeForCreate(nextId)}
        groupAssignments={groupAssignments}
        isLoadingAssignments={isLoadingAssignments}
        form={createForm}
        onChange={setCreateForm}
        onSubmit={handleCreateSchedule}
        isSubmitting={isSubmitting}
        error={modalError}
      />
    </div>
  );
};
