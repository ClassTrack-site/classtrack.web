import React from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { Badge, Card, Input } from '@/shared/components/ui';
import type { SessionItem } from '@/features/sessions';
import type { GroupEnrollmentItem } from '../interfaces/academic.types';

interface GroupDirectorListCardProps {
  activeTab: 'students' | 'sessions';
  onTabChange: (tab: 'students' | 'sessions') => void;
  studentQuery: string;
  onStudentQueryChange: (q: string) => void;
  students: GroupEnrollmentItem[];
  selectedStudentId?: string;
  onSelectStudent: (student: GroupEnrollmentItem) => void;
  onDownloadBoletin: (student: GroupEnrollmentItem) => void;
  sessions: SessionItem[];
  onOpenSessionAttendance: (sessionId: string) => void;
}

export const GroupDirectorListCard: React.FC<GroupDirectorListCardProps> = ({
  activeTab,
  onTabChange,
  studentQuery,
  onStudentQueryChange,
  students,
  selectedStudentId,
  onSelectStudent,
  onDownloadBoletin,
  sessions,
  onOpenSessionAttendance,
}) => {
  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div className="flex items-center gap-8 border-b border-border-subtle">
        <button
          type="button"
          onClick={() => onTabChange('students')}
          className={`pb-3 -mb-px border-b-2 text-[15px] transition-colors cursor-pointer ${
            activeTab === 'students'
              ? 'border-primary text-text-primary font-semibold'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Estudiantes
        </button>
        <button
          type="button"
          onClick={() => onTabChange('sessions')}
          className={`pb-3 -mb-px border-b-2 text-[14px] transition-colors cursor-pointer ${
            activeTab === 'sessions'
              ? 'border-primary text-text-primary font-semibold'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Sesiones recientes
        </button>
      </div>

      {activeTab === 'students' ? (
        <>
          <Input
            compact
            aria-label="Buscar estudiante del grupo"
            placeholder="Buscar por nombre o documento"
            value={studentQuery}
            onChange={(e) => onStudentQueryChange(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />

          {students.length === 0 ? (
            <p className="py-8 text-center text-[13px] text-text-secondary">
              No se encontraron estudiantes en este grupo.
            </p>
          ) : (
            <div className="divide-y divide-border-subtle">
              {students.map((st) => {
                const isSelected = selectedStudentId === st.id;
                return (
                  <div
                    key={st.id}
                    className={`px-3 py-3.5 rounded-[10px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      isSelected ? 'bg-primary-tint' : 'hover:bg-surface-subtle/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-text-primary truncate">
                        {st.firstName} {st.lastName}
                      </p>
                      <p className="text-[11px] text-text-secondary mt-0.5 tabular-nums">
                        {st.documentType} {st.documentNumber}
                      </p>
                    </div>

                    <div className="flex items-center gap-5 shrink-0 text-[12px] font-medium">
                      <button
                        type="button"
                        onClick={() => onSelectStudent(st)}
                        className="text-primary hover:underline cursor-pointer"
                      >
                        Ver acudiente
                      </button>
                      <button
                        type="button"
                        onClick={() => onDownloadBoletin(st)}
                        className="text-primary hover:underline cursor-pointer"
                      >
                        Boletín ↓
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      ) : sessions.length === 0 ? (
        <p className="py-8 text-center text-[13px] text-text-secondary">
          No hay sesiones registradas para este grupo en los últimos 7 días.
        </p>
      ) : (
        <div className="divide-y divide-border-subtle">
          {sessions.map((ses) => {
            const blocked = ses.status === 'cancelled' || ses.status === 'rescheduled';
            return (
              <button
                key={ses.id}
                type="button"
                disabled={blocked}
                onClick={() => onOpenSessionAttendance(ses.id)}
                className="w-full py-3.5 px-2 flex items-center justify-between gap-3 text-left hover:bg-surface-subtle/60 rounded-[10px] cursor-pointer disabled:opacity-50"
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-text-primary truncate">
                    {ses.subjectName} · {String(ses.date).slice(0, 10)}
                  </p>
                  <p className="text-[11px] text-text-secondary truncate mt-0.5">
                    {ses.startTime.slice(0, 5)}–{ses.endTime.slice(0, 5)} · {ses.classroomName} ·{' '}
                    {ses.teacherFirstName} {ses.teacherLastName}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge
                    variant={
                      ses.status === 'completed'
                        ? 'present'
                        : ses.status === 'cancelled'
                          ? 'absent'
                          : ses.status === 'rescheduled'
                            ? 'warning'
                            : 'sky'
                    }
                    size="sm"
                  >
                    {ses.status === 'completed'
                      ? 'Completada'
                      : ses.status === 'cancelled'
                        ? 'Cancelada'
                        : ses.status === 'rescheduled'
                          ? 'Reprogramada'
                          : 'Programada'}
                  </Badge>
                  <ChevronRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
};
