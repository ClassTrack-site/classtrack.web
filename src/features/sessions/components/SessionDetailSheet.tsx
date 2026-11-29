import React from 'react';
import { Badge, BottomSheet, Button, Select } from '@/shared/components/ui';
import { UserCheck, XCircle, ClipboardList } from 'lucide-react';
import type { ClassroomItem } from '@/features/academic';
import type { UserItem } from '@/features/users';
import type { SessionItem } from '../interfaces/sessions.types';
import { SESSION_BADGE } from '../constants/sessionBadges';
import { SessionRescheduleForm } from './SessionRescheduleForm';
import { Input } from '@/shared/components/ui';

interface SessionDetailSheetProps {
  selectedSession: SessionItem | null;
  onClose: () => void;
  isSchoolAdmin: boolean;
  actionTab: 'info' | 'reschedule' | 'cancel' | 'substitute';
  onActionTabChange: (tab: 'info' | 'reschedule' | 'cancel' | 'substitute') => void;
  onClearError: () => void;
  onOpenAttendance: (sessionId: string) => void;
  classrooms: ClassroomItem[];
  teachers: UserItem[];
  resDate: string;
  onResDateChange: (v: string) => void;
  resStart: string;
  onResStartChange: (v: string) => void;
  resEnd: string;
  onResEndChange: (v: string) => void;
  resClassroomId: string;
  onResClassroomIdChange: (v: string) => void;
  resReason: string;
  onResReasonChange: (v: string) => void;
  onReschedule: (e: React.FormEvent) => void;
  substituteTeacherId: string;
  onSubstituteTeacherIdChange: (v: string) => void;
  onAssignSubstitute: (e: React.FormEvent) => void;
  cancelReason: string;
  onCancelReasonChange: (v: string) => void;
  onCancelSession: (e: React.FormEvent) => void;
  modalError: string | null;
  isSubmitting: boolean;
}

export const SessionDetailSheet: React.FC<SessionDetailSheetProps> = ({
  selectedSession,
  onClose,
  isSchoolAdmin,
  actionTab,
  onActionTabChange,
  onClearError,
  onOpenAttendance,
  classrooms,
  teachers,
  resDate,
  onResDateChange,
  resStart,
  onResStartChange,
  resEnd,
  onResEndChange,
  resClassroomId,
  onResClassroomIdChange,
  resReason,
  onResReasonChange,
  onReschedule,
  substituteTeacherId,
  onSubstituteTeacherIdChange,
  onAssignSubstitute,
  cancelReason,
  onCancelReasonChange,
  onCancelSession,
  modalError,
  isSubmitting,
}) => {
  return (
    <BottomSheet
      isOpen={!!selectedSession}
      onClose={onClose}
      title={selectedSession ? `${selectedSession.subjectName} • ${selectedSession.groupName}` : 'Sesión'}
      subtitle={
        selectedSession
          ? `${String(selectedSession.date).slice(0, 10)} • ${selectedSession.startTime.slice(0, 5)}-${selectedSession.endTime.slice(0, 5)}`
          : ''
      }
    >
      {selectedSession && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            <Button
              size="sm"
              variant={actionTab === 'info' ? 'primary' : 'outline'}
              onClick={() => {
                onActionTabChange('info');
                onClearError();
              }}
            >
              Detalle
            </Button>
            {isSchoolAdmin && selectedSession.status === 'scheduled' && (
              <>
                <Button
                  size="sm"
                  variant={actionTab === 'reschedule' ? 'primary' : 'outline'}
                  onClick={() => {
                    onActionTabChange('reschedule');
                    onClearError();
                  }}
                >
                  Reprogramar
                </Button>
                <Button
                  size="sm"
                  variant={actionTab === 'substitute' ? 'primary' : 'outline'}
                  onClick={() => {
                    onActionTabChange('substitute');
                    onClearError();
                  }}
                  leftIcon={<UserCheck className="h-3.5 w-3.5" />}
                >
                  Suplente
                </Button>
                <Button
                  size="sm"
                  variant={actionTab === 'cancel' ? 'danger' : 'outline'}
                  onClick={() => {
                    onActionTabChange('cancel');
                    onClearError();
                  }}
                  leftIcon={<XCircle className="h-3.5 w-3.5" />}
                >
                  Cancelar
                </Button>
              </>
            )}
          </div>

          {actionTab === 'info' && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                <div>
                  <span className="text-slate-400 block">Estado</span>
                  <Badge variant={SESSION_BADGE[selectedSession.status].variant} size="sm" className="mt-0.5">
                    {SESSION_BADGE[selectedSession.status].label}
                  </Badge>
                </div>
                <div>
                  <span className="text-slate-400 block">Aula</span>
                  <span className="font-bold text-slate-800">{selectedSession.classroomName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Docente Titular</span>
                  <span className="font-bold text-slate-800">
                    {selectedSession.teacherFirstName} {selectedSession.teacherLastName}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Grado</span>
                  <span className="font-bold text-slate-800">{selectedSession.grade}</span>
                </div>
                {selectedSession.cancellationReason && (
                  <div className="col-span-2">
                    <span className="text-slate-400 block">Motivo registrado</span>
                    <span className="font-semibold text-rose-700">{selectedSession.cancellationReason}</span>
                  </div>
                )}
              </div>
              {selectedSession.status !== 'cancelled' && selectedSession.status !== 'rescheduled' && (
                <Button
                  variant="primary"
                  className="w-full"
                  leftIcon={<ClipboardList className="h-4 w-4" />}
                  onClick={() => {
                    onClose();
                    onOpenAttendance(selectedSession.id);
                  }}
                >
                  Abrir Planilla de Asistencia
                </Button>
              )}
            </div>
          )}

          {actionTab === 'reschedule' && (
            <SessionRescheduleForm
              classrooms={classrooms}
              resDate={resDate}
              onResDateChange={onResDateChange}
              resStart={resStart}
              onResStartChange={onResStartChange}
              resEnd={resEnd}
              onResEndChange={onResEndChange}
              resClassroomId={resClassroomId}
              onResClassroomIdChange={onResClassroomIdChange}
              resReason={resReason}
              onResReasonChange={onResReasonChange}
              onSubmit={onReschedule}
              modalError={modalError}
              isSubmitting={isSubmitting}
            />
          )}

          {actionTab === 'substitute' && (
            <form onSubmit={onAssignSubstitute} className="space-y-3">
              <Select
                label="Seleccionar Docente Suplente *"
                required
                value={substituteTeacherId}
                onChange={(e) => onSubstituteTeacherIdChange(e.target.value)}
                options={[
                  { value: '', label: 'Seleccione un docente activo...' },
                  ...teachers
                    .filter((t) => t.id !== selectedSession.teacherId)
                    .map((t) => ({ value: t.id, label: `${t.firstName} ${t.lastName}` })),
                ]}
              />
              <p className="text-[11px] text-slate-500">
                Habilita al docente suplente para tomar asistencia únicamente en esta sesión puntual.
              </p>
              {modalError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
                  {modalError}
                </div>
              )}
              <Button type="submit" variant="primary" className="w-full" isLoading={isSubmitting}>
                Asignar Suplente
              </Button>
            </form>
          )}

          {actionTab === 'cancel' && (
            <form onSubmit={onCancelSession} className="space-y-3">
              <Input
                label="Motivo de Cancelación (mín. 5 caracteres) *"
                required
                minLength={5}
                placeholder="Ej: Suspensión por corte de energía eléctrica"
                value={cancelReason}
                onChange={(e) => onCancelReasonChange(e.target.value)}
              />
              {modalError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
                  {modalError}
                </div>
              )}
              <Button type="submit" variant="danger" className="w-full" isLoading={isSubmitting}>
                Cancelar Sesión e Invalidar Alertas
              </Button>
            </form>
          )}
        </div>
      )}
    </BottomSheet>
  );
};
