import React from 'react';
import { Button, Input, InsetGroup, InsetItem, Select } from '@/shared/components/ui';
import { BookOpen, RefreshCw } from 'lucide-react';
import type { UserItem } from '@/features/users';
import type { SubjectItem, TeacherAssignmentItem } from '../interfaces/academic.types';

interface GroupAssignmentsTabProps {
  subjects: SubjectItem[];
  teachers: UserItem[];
  assignments: TeacherAssignmentItem[];
  assignSubjectId: string;
  onAssignSubjectIdChange: (v: string) => void;
  assignTeacherId: string;
  onAssignTeacherIdChange: (v: string) => void;
  onCreateAssignment: (e: React.FormEvent) => void;
  reassignTargetId: string | null;
  onToggleReassign: (assignmentId: string | null) => void;
  reassignTeacherId: string;
  onReassignTeacherIdChange: (v: string) => void;
  reassignDate: string;
  onReassignDateChange: (v: string) => void;
  inheritOpenWindow: boolean;
  onInheritOpenWindowChange: (v: boolean) => void;
  onReassignTeacher: (e: React.FormEvent) => void;
  isSaving: boolean;
}

export const GroupAssignmentsTab: React.FC<GroupAssignmentsTabProps> = ({
  subjects,
  teachers,
  assignments,
  assignSubjectId,
  onAssignSubjectIdChange,
  assignTeacherId,
  onAssignTeacherIdChange,
  onCreateAssignment,
  reassignTargetId,
  onToggleReassign,
  reassignTeacherId,
  onReassignTeacherIdChange,
  reassignDate,
  onReassignDateChange,
  inheritOpenWindow,
  onInheritOpenWindowChange,
  onReassignTeacher,
  isSaving,
}) => {
  return (
    <div className="space-y-4">
      <form onSubmit={onCreateAssignment} className="space-y-2.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
        <span className="text-xs font-bold text-slate-700 block">Nueva Asignación Docente</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Select
            label="Materia *"
            required
            value={assignSubjectId}
            onChange={(e) => onAssignSubjectIdChange(e.target.value)}
            options={[
              { value: '', label: 'Seleccione materia...' },
              ...subjects.map((s) => ({ value: s.id, label: `${s.name} (${s.code})` })),
            ]}
          />
          <Select
            label="Docente *"
            required
            value={assignTeacherId}
            onChange={(e) => onAssignTeacherIdChange(e.target.value)}
            options={[
              { value: '', label: 'Seleccione docente...' },
              ...teachers.map((t) => ({ value: t.id, label: `${t.firstName} ${t.lastName}` })),
            ]}
          />
        </div>
        <Button type="submit" size="sm" variant="primary" isLoading={isSaving}>
          Asignar Materia a Docente
        </Button>
      </form>

      <InsetGroup title="Asignaciones Activas">
        {assignments.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500">Sin asignaciones registradas.</div>
        ) : (
          assignments.map((a) => (
            <div key={a.id} className="p-3 space-y-2">
              <InsetItem
                className="px-0 py-0"
                title={`${a.subjectName} (${a.subjectCode})`}
                subtitle={`Prof. ${a.teacherFirstName} ${a.teacherLastName} • Año ${a.schoolYear}`}
                icon={<BookOpen className="h-4 w-4" />}
                trailing={
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      onToggleReassign(reassignTargetId === a.id ? null : a.id);
                      onReassignTeacherIdChange('');
                      onInheritOpenWindowChange(false);
                    }}
                    leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                  >
                    Reasignar
                  </Button>
                }
              />
              {reassignTargetId === a.id && (
                <form onSubmit={onReassignTeacher} className="p-3 bg-sky-50/70 rounded-xl space-y-2 border border-sky-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Select
                      label="Nuevo Docente Titular *"
                      required
                      value={reassignTeacherId}
                      onChange={(e) => onReassignTeacherIdChange(e.target.value)}
                      options={[
                        { value: '', label: 'Seleccionar reemplazo...' },
                        ...teachers
                          .filter((t) => t.id !== a.teacherId)
                          .map((t) => ({ value: t.id, label: `${t.firstName} ${t.lastName}` })),
                      ]}
                    />
                    <Input
                      label="Fecha Efectiva *"
                      type="date"
                      required
                      value={reassignDate}
                      onChange={(e) => onReassignDateChange(e.target.value)}
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-700 font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inheritOpenWindow}
                      onChange={(e) => onInheritOpenWindowChange(e.target.checked)}
                      className="rounded border-slate-300"
                    />
                    Heredar sesiones abiertas en ventana de 72h sin asistencia (RN-VID-04)
                  </label>
                  <Button type="submit" size="sm" variant="primary" isLoading={isSaving}>
                    Confirmar Reasignación
                  </Button>
                </form>
              )}
            </div>
          ))
        )}
      </InsetGroup>
    </div>
  );
};
