import React from 'react';
import { BottomSheet, SegmentedControl } from '@/shared/components/ui';
import { Loader2, AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { UserItem } from '@/features/users';
import type { AcademicGroup, SubjectItem } from '../interfaces/academic.types';
import { useGroupDetail } from '../hooks/useGroupDetail';
import { GroupOverviewTab } from './GroupOverviewTab';
import { GroupAssignmentsTab } from './GroupAssignmentsTab';
import { GroupStudentsTab } from './GroupStudentsTab';

interface GroupDetailSheetProps {
  groupId: string | null;
  allGroups: AcademicGroup[];
  subjects: SubjectItem[];
  teachers: UserItem[];
  students: UserItem[];
  onClose: () => void;
  onUpdated: () => Promise<void>;
}

export const GroupDetailSheet: React.FC<GroupDetailSheetProps> = ({
  groupId,
  allGroups,
  subjects,
  teachers,
  students,
  onClose,
  onUpdated,
}) => {
  const {
    tab,
    setTab,
    group,
    assignments,
    enrollments,
    enrollmentDate,
    setEnrollmentDate,
    isLoading,
    isSaving,
    feedback,
    setFeedback,
    editName,
    setEditName,
    editGrade,
    setEditGrade,
    editYear,
    setEditYear,
    newDirectorId,
    setNewDirectorId,
    assignTeacherId,
    setAssignTeacherId,
    assignSubjectId,
    setAssignSubjectId,
    reassignTargetId,
    setReassignTargetId,
    reassignTeacherId,
    setReassignTeacherId,
    reassignDate,
    setReassignDate,
    inheritOpenWindow,
    setInheritOpenWindow,
    enrollStudentId,
    setEnrollStudentId,
    enrollStartDate,
    setEnrollStartDate,
    transferStudentId,
    setTransferStudentId,
    transferNewGroupId,
    setTransferNewGroupId,
    transferEffectiveDate,
    setTransferEffectiveDate,
    handleUpdateGroup,
    handleChangeDirector,
    handleCreateAssignment,
    handleReassignTeacher,
    handleEnrollStudent,
    handleTransferStudent,
  } = useGroupDetail(groupId, onUpdated);

  return (
    <BottomSheet
      isOpen={!!groupId}
      onClose={onClose}
      title={group ? `Grupo ${group.name} (${group.grade})` : 'Detalle del Grupo'}
      subtitle={
        group
          ? `Año ${group.schoolYear} • Director: ${group.directorFirstName ? `${group.directorFirstName} ${group.directorLastName}` : 'Sin asignar'}`
          : ''
      }
      maxHeight="max-h-[92vh]"
    >
      {isLoading && !group ? (
        <div className="py-10 flex justify-center">
          <Loader2 className="h-6 w-6 text-primary animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          <SegmentedControl
            size="sm"
            options={[
              { value: 'overview', label: 'Configuración' },
              { value: 'assignments', label: `Docentes (${assignments.length})` },
              { value: 'students', label: `Matrículas (${enrollments.length})` },
            ]}
            value={tab}
            onChange={(val) => {
              setTab(val as 'overview' | 'assignments' | 'students');
              setFeedback(null);
            }}
          />

          {feedback && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                feedback.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : feedback.type === 'warn'
                    ? 'bg-amber-50 border-amber-200 text-amber-800'
                    : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              {feedback.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : feedback.type === 'warn' ? (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {tab === 'overview' && (
            <GroupOverviewTab
              editName={editName}
              onEditNameChange={setEditName}
              editGrade={editGrade}
              onEditGradeChange={setEditGrade}
              editYear={editYear}
              onEditYearChange={setEditYear}
              onUpdateGroup={handleUpdateGroup}
              newDirectorId={newDirectorId}
              onNewDirectorIdChange={setNewDirectorId}
              teachers={teachers}
              onChangeDirector={handleChangeDirector}
              isSaving={isSaving}
            />
          )}

          {tab === 'assignments' && (
            <GroupAssignmentsTab
              subjects={subjects}
              teachers={teachers}
              assignments={assignments}
              assignSubjectId={assignSubjectId}
              onAssignSubjectIdChange={setAssignSubjectId}
              assignTeacherId={assignTeacherId}
              onAssignTeacherIdChange={setAssignTeacherId}
              onCreateAssignment={handleCreateAssignment}
              reassignTargetId={reassignTargetId}
              onToggleReassign={setReassignTargetId}
              reassignTeacherId={reassignTeacherId}
              onReassignTeacherIdChange={setReassignTeacherId}
              reassignDate={reassignDate}
              onReassignDateChange={setReassignDate}
              inheritOpenWindow={inheritOpenWindow}
              onInheritOpenWindowChange={setInheritOpenWindow}
              onReassignTeacher={handleReassignTeacher}
              isSaving={isSaving}
            />
          )}

          {tab === 'students' && (
            <GroupStudentsTab
              groupId={groupId}
              allGroups={allGroups}
              students={students}
              enrollments={enrollments}
              enrollStudentId={enrollStudentId}
              onEnrollStudentIdChange={setEnrollStudentId}
              enrollStartDate={enrollStartDate}
              onEnrollStartDateChange={setEnrollStartDate}
              onEnrollStudent={handleEnrollStudent}
              enrollmentDate={enrollmentDate}
              onEnrollmentDateChange={setEnrollmentDate}
              transferStudentId={transferStudentId}
              onToggleTransfer={setTransferStudentId}
              transferNewGroupId={transferNewGroupId}
              onTransferNewGroupIdChange={setTransferNewGroupId}
              transferEffectiveDate={transferEffectiveDate}
              onTransferEffectiveDateChange={setTransferEffectiveDate}
              onTransferStudent={handleTransferStudent}
              isSaving={isSaving}
            />
          )}
        </div>
      )}
    </BottomSheet>
  );
};
