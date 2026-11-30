import React from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { Badge, Button, Card, PageHeader, Select } from '@/shared/components/ui';
import { useSchedulesMatrix } from '../hooks/useSchedulesMatrix';
import { SchedulesWeeklyGrid } from '../components/SchedulesWeeklyGrid';
import { CreateScheduleSheet } from '../components/CreateScheduleSheet';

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
    calendarEvents,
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

  const selectedGroup = groups.find((g) => g.id === groupFilter);
  const gridTitle = selectedGroup
    ? `Horario de ${selectedGroup.name}`
    : isSchoolAdmin
      ? 'Horario institucional'
      : 'Mi horario semanal';

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="HORARIOS"
        title="Una semana bien organizada."
        subtitle="Consulta y administra las franjas de clase de tu institución."
        action={
          isSchoolAdmin ? (
            <Button variant="primary" onClick={handleOpenCreate}>
              Nueva franja
            </Button>
          ) : undefined
        }
      />

      {toastMsg && (
        <Card className="p-3.5 bg-success-soft border-success/20 text-success text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span className="font-medium">{toastMsg}</span>
        </Card>
      )}

      {/* Filtros en línea (Figma 09 · Horarios semanales) */}
      <div className="space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 max-w-[740px]">
            <Select
              variant="filter"
              aria-label="Filtrar por grupo"
              value={groupFilter}
              onChange={(e) => setGroupFilter(e.target.value)}
              options={[
                { value: '', label: 'Todos los grupos' },
                ...groups.map((g) => ({ value: g.id, label: `Grupo: ${g.name}` })),
              ]}
            />
            {isSchoolAdmin && (
              <Select
                variant="filter"
                aria-label="Filtrar por docente"
                value={teacherFilter}
                onChange={(e) => setTeacherFilter(e.target.value)}
                options={[
                  { value: '', label: 'Todos los docentes' },
                  ...teachers.map((t) => ({ value: t.id, label: `${t.firstName} ${t.lastName}` })),
                ]}
              />
            )}
            <Select
              variant="filter"
              aria-label="Filtrar por aula"
              value={classroomFilter}
              onChange={(e) => setClassroomFilter(e.target.value)}
              options={[
                { value: '', label: 'Todas las aulas' },
                ...classrooms.map((c) => ({ value: c.id, label: c.name })),
              ]}
            />
          </div>

          <Badge variant="neutral" size="sm" className="self-start lg:self-center">
            Vista semanal · {schedules.length} franjas
          </Badge>
        </div>

        <p className="text-[11px] text-text-secondary">
          Vigencia · Año lectivo {new Date().getFullYear()}
        </p>
      </div>

      {isLoading ? (
        <Card className="p-12 flex flex-col items-center justify-center gap-3">
          <Loader2 className="h-7 w-7 text-primary animate-spin" />
          <p className="text-xs text-text-secondary">Cargando malla horaria...</p>
        </Card>
      ) : error ? (
        <Card className="p-8 text-center space-y-3">
          <p className="text-sm text-danger font-medium">{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void fetchSchedules()}>
            Reintentar
          </Button>
        </Card>
      ) : (
        <SchedulesWeeklyGrid
          schedules={schedules}
          calendarEvents={calendarEvents}
          dayNumber={dayNumber}
          onSelectDay={setDayNumber}
          title={gridTitle}
          isSchoolAdmin={isSchoolAdmin}
          onDeleteSchedule={(item) => void handleDeleteSchedule(item)}
        />
      )}

      {isSchoolAdmin && (
        <CreateScheduleSheet
          isOpen={isCreateOpen}
          onClose={() => setIsCreateOpen(false)}
          selectedGroupId={selectedGroupForCreate}
          onGroupChange={(val) => void handleGroupChangeForCreate(val)}
          groups={groups}
          groupAssignments={groupAssignments}
          isLoadingAssignments={isLoadingAssignments}
          classrooms={classrooms}
          form={createForm}
          onChange={setCreateForm}
          onSubmit={handleCreateSchedule}
          isSubmitting={isSubmitting}
          error={modalError}
        />
      )}
    </div>
  );
};
