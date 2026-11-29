import React from 'react';
import { Button, Card, SegmentedControl } from '@/shared/components/ui';
import { Plus, Loader2, CheckCircle2, CalendarCheck2 } from 'lucide-react';
import { GroupDetailSheet } from '../components/GroupDetailSheet';
import { YearCloseSheet } from '../components/YearCloseSheet';
import { CreateGroupSheet } from '../components/CreateGroupSheet';
import { SubjectFormSheet } from '../components/SubjectFormSheet';
import { ClassroomFormSheet } from '../components/ClassroomFormSheet';
import { CreatePeriodSheet } from '../components/CreatePeriodSheet';
import { CalendarEventSheet } from '../components/CalendarEventSheet';
import { AcademicCatalogTabs } from '../components/AcademicCatalogTabs';
import { useAcademicStructure, type AcademicTab } from '../hooks/useAcademicStructure';

export const AcademicStructurePage: React.FC = () => {
  const {
    tab,
    setTab,
    groups,
    subjects,
    classrooms,
    periods,
    calendar,
    teachers,
    students,
    isLoading,
    error,
    toastMsg,
    showToast,
    selectedGroupId,
    setSelectedGroupId,
    isYearCloseOpen,
    setIsYearCloseOpen,
    isCreateGroupOpen,
    setIsCreateGroupOpen,
    groupForm,
    setGroupForm,
    editingSubject,
    setEditingSubject,
    subjectForm,
    setSubjectForm,
    editingClassroom,
    setEditingClassroom,
    classroomForm,
    setClassroomForm,
    isCreatePeriodOpen,
    setIsCreatePeriodOpen,
    periodForm,
    setPeriodForm,
    editingEvent,
    setEditingEvent,
    eventForm,
    setEventForm,
    isSubmitting,
    modalError,
    loadAcademicData,
    handleOpenAddButton,
    handleSaveGroup,
    handleSaveSubject,
    handleSaveClassroom,
    handleSavePeriod,
    handleSaveCalendarEvent,
    handleDeleteCalendarEvent,
    openEditSubject,
    openEditClassroom,
    openEditEvent,
  } = useAcademicStructure();

  return (
    <div className="space-y-5 max-w-2xl md:max-w-5xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Gestión Académica</h1>
          <p className="text-xs text-slate-500 font-medium">
            Grupos, asignaciones docentes, matrículas, materias, aulas, periodos y calendario escolar
          </p>
        </div>
        <div className="flex items-center gap-2">
          {tab === 'groups' && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<CalendarCheck2 className="h-4 w-4" />}
              onClick={() => setIsYearCloseOpen(true)}
            >
              Cierre Anual
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={handleOpenAddButton}
          >
            Agregar
          </Button>
        </div>
      </div>

      {toastMsg && (
        <Card className="p-3.5 bg-emerald-50 border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span className="font-semibold">{toastMsg}</span>
        </Card>
      )}

      <SegmentedControl
        options={[
          { value: 'groups', label: `Grupos (${groups.length})` },
          { value: 'subjects', label: `Materias (${subjects.length})` },
          { value: 'classrooms', label: `Aulas (${classrooms.length})` },
          { value: 'periods', label: `Periodos (${periods.length})` },
          { value: 'calendar', label: `Calendario (${calendar.length})` },
        ]}
        value={tab}
        onChange={(val) => setTab(val as AcademicTab)}
      />

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[250px] gap-2">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Cargando catálogo institucional...</p>
        </div>
      ) : error ? (
        <Card className="p-6 text-center space-y-2">
          <p className="text-sm text-rose-600 font-medium">{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void loadAcademicData()}>
            Reintentar
          </Button>
        </Card>
      ) : (
        <AcademicCatalogTabs
          tab={tab}
          groups={groups}
          subjects={subjects}
          classrooms={classrooms}
          periods={periods}
          calendar={calendar}
          onSelectGroup={setSelectedGroupId}
          onEditSubject={openEditSubject}
          onEditClassroom={openEditClassroom}
          onEditEvent={openEditEvent}
          onDeleteEvent={(ev) => void handleDeleteCalendarEvent(ev)}
          onRefresh={loadAcademicData}
          onFeedback={showToast}
        />
      )}

      <GroupDetailSheet
        key={selectedGroupId ?? 'closed'}
        groupId={selectedGroupId}
        allGroups={groups}
        subjects={subjects}
        teachers={teachers}
        students={students}
        onClose={() => setSelectedGroupId(null)}
        onUpdated={loadAcademicData}
      />

      <YearCloseSheet
        isOpen={isYearCloseOpen}
        groups={groups}
        onClose={() => setIsYearCloseOpen(false)}
        onSuccess={async (res) => {
          showToast(res.message);
          await loadAcademicData();
        }}
      />

      <CreateGroupSheet
        isOpen={isCreateGroupOpen}
        onClose={() => setIsCreateGroupOpen(false)}
        form={groupForm}
        onChange={setGroupForm}
        teachers={teachers}
        onSubmit={handleSaveGroup}
        isSubmitting={isSubmitting}
        error={modalError}
      />

      <SubjectFormSheet
        editingSubject={editingSubject}
        onClose={() => setEditingSubject(null)}
        form={subjectForm}
        onChange={setSubjectForm}
        onSubmit={handleSaveSubject}
        isSubmitting={isSubmitting}
        error={modalError}
      />

      <ClassroomFormSheet
        editingClassroom={editingClassroom}
        onClose={() => setEditingClassroom(null)}
        form={classroomForm}
        onChange={setClassroomForm}
        onSubmit={handleSaveClassroom}
        isSubmitting={isSubmitting}
        error={modalError}
      />

      <CreatePeriodSheet
        isOpen={isCreatePeriodOpen}
        onClose={() => setIsCreatePeriodOpen(false)}
        form={periodForm}
        onChange={setPeriodForm}
        onSubmit={handleSavePeriod}
        isSubmitting={isSubmitting}
        error={modalError}
      />

      <CalendarEventSheet
        editingEvent={editingEvent}
        onClose={() => setEditingEvent(null)}
        form={eventForm}
        onChange={setEventForm}
        onSubmit={handleSaveCalendarEvent}
        isSubmitting={isSubmitting}
        error={modalError}
      />
    </div>
  );
};
