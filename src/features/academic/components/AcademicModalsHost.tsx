import React from 'react';
import { GroupDetailSheet } from './GroupDetailSheet';
import { YearCloseSheet } from './YearCloseSheet';
import { CreateGroupSheet } from './CreateGroupSheet';
import { SubjectFormSheet } from './SubjectFormSheet';
import { ClassroomFormSheet } from './ClassroomFormSheet';
import { CreatePeriodSheet } from './CreatePeriodSheet';
import { CalendarEventSheet } from './CalendarEventSheet';
import type { useAcademicStructure } from '../hooks/useAcademicStructure';

interface AcademicModalsHostProps {
  academic: ReturnType<typeof useAcademicStructure>;
}

/**
 * Contenedor de los cajones y formularios modales del módulo académico.
 */
export const AcademicModalsHost: React.FC<AcademicModalsHostProps> = ({ academic }) => {
  return (
    <>
      <GroupDetailSheet
        key={academic.selectedGroupId ?? 'closed'}
        groupId={academic.selectedGroupId}
        allGroups={academic.groups}
        subjects={academic.subjects}
        teachers={academic.teachers}
        students={academic.students}
        onClose={() => academic.setSelectedGroupId(null)}
        onUpdated={academic.loadAcademicData}
      />

      <YearCloseSheet
        isOpen={academic.isYearCloseOpen}
        groups={academic.groups}
        onClose={() => academic.setIsYearCloseOpen(false)}
        onSuccess={async (res) => {
          academic.showToast(res.message);
          await academic.loadAcademicData();
        }}
      />

      <CreateGroupSheet
        isOpen={academic.isCreateGroupOpen}
        onClose={() => academic.setIsCreateGroupOpen(false)}
        form={academic.groupForm}
        onChange={academic.setGroupForm}
        teachers={academic.teachers}
        onSubmit={academic.handleSaveGroup}
        isSubmitting={academic.isSubmitting}
        error={academic.modalError}
      />

      <SubjectFormSheet
        editingSubject={academic.editingSubject}
        onClose={() => academic.setEditingSubject(null)}
        form={academic.subjectForm}
        onChange={academic.setSubjectForm}
        onSubmit={academic.handleSaveSubject}
        isSubmitting={academic.isSubmitting}
        error={academic.modalError}
      />

      <ClassroomFormSheet
        editingClassroom={academic.editingClassroom}
        onClose={() => academic.setEditingClassroom(null)}
        form={academic.classroomForm}
        onChange={academic.setClassroomForm}
        onSubmit={academic.handleSaveClassroom}
        isSubmitting={academic.isSubmitting}
        error={academic.modalError}
      />

      <CreatePeriodSheet
        isOpen={academic.isCreatePeriodOpen}
        onClose={() => academic.setIsCreatePeriodOpen(false)}
        form={academic.periodForm}
        onChange={academic.setPeriodForm}
        onSubmit={academic.handleSavePeriod}
        isSubmitting={academic.isSubmitting}
        error={academic.modalError}
      />

      <CalendarEventSheet
        editingEvent={academic.editingEvent}
        onClose={() => academic.setEditingEvent(null)}
        form={academic.eventForm}
        onChange={academic.setEventForm}
        onSubmit={academic.handleSaveCalendarEvent}
        isSubmitting={academic.isSubmitting}
        error={academic.modalError}
      />
    </>
  );
};
