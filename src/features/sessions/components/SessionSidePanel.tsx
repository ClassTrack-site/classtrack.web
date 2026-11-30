import React from 'react';
import { Badge, Button, Card } from '@/shared/components/ui';
import type { SessionItem } from '../interfaces/sessions.types';
import { SESSION_BADGE } from '../constants/sessionBadges';

interface SessionSidePanelProps {
  session: SessionItem | null;
  substituteTeacherName?: string;
  isSchoolAdmin: boolean;
  onOpenAttendance: (sessionId: string) => void;
  onOpenAction: (action: 'reschedule' | 'substitute' | 'cancel') => void;
}

function formatSessionHeadingDate(dateIso: string): string {
  const parsed = new Date(`${String(dateIso).slice(0, 10)}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return String(dateIso).slice(0, 10);
  const text = parsed.toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export const SessionSidePanel: React.FC<SessionSidePanelProps> = ({
  session,
  substituteTeacherName,
  isSchoolAdmin,
  onOpenAttendance,
  onOpenAction,
}) => {
  if (!session) {
    return (
      <Card className="p-6 text-center space-y-2">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
          DETALLE DE SESIÓN
        </p>
        <p className="text-[13px] text-text-secondary pt-3">
          Selecciona una sesión de la lista para ver sus detalles y acciones disponibles.
        </p>
      </Card>
    );
  }

  const badge = SESSION_BADGE[session.status];
  const canTakeAttendance = session.status !== 'cancelled' && session.status !== 'rescheduled';
  const canManage = isSchoolAdmin && session.status === 'scheduled';

  return (
    <Card className="p-6 space-y-5 sticky top-[96px]">
      <div className="space-y-2.5">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
          DETALLE DE SESIÓN
        </p>
        <h3 className="text-[22px] font-semibold text-text-primary tracking-tight leading-snug">
          {session.subjectName}
        </h3>
        <p className="text-[13px] text-text-secondary">
          {session.groupName} · {formatSessionHeadingDate(session.date)}
        </p>
        <div>
          <Badge variant={badge.variant} size="sm">
            {badge.label}
          </Badge>
        </div>
      </div>

      <div className="h-px bg-border-subtle" />

      <div className="space-y-4">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
            HORARIO
          </p>
          <p className="text-[14px] font-medium text-text-primary mt-1 tabular-nums">
            {session.startTime.slice(0, 5)}–{session.endTime.slice(0, 5)}
          </p>
        </div>

        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
            AULA
          </p>
          <p className="text-[14px] font-medium text-text-primary mt-1">{session.classroomName}</p>
        </div>

        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
            DOCENTE TITULAR
          </p>
          <p className="text-[14px] font-medium text-text-primary mt-1">
            {session.teacherFirstName} {session.teacherLastName}
          </p>
        </div>

        {session.substituteTeacherId && (
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-wider text-purple">
              SUPLENTE ASIGNADO
            </p>
            <p className="text-[13px] font-medium text-text-primary mt-1">
              {substituteTeacherName || 'Docente suplente asignado'}
            </p>
          </div>
        )}

        {session.cancellationReason && (
          <div className="p-3 rounded-[10px] bg-danger-soft text-[12px] text-danger">
            {session.cancellationReason}
          </div>
        )}
      </div>

      <div className="space-y-2.5 pt-2">
        {canTakeAttendance && (
          <Button
            type="button"
            variant="primary"
            className="w-full justify-between"
            onClick={() => onOpenAttendance(session.id)}
          >
            <span>Abrir planilla</span>
            <span aria-hidden="true">→</span>
          </Button>
        )}

        {canManage && (
          <>
            <div className="grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                variant="subtle"
                size="sm"
                className="w-full"
                onClick={() => onOpenAction('reschedule')}
              >
                Reprogramar
              </Button>
              <Button
                type="button"
                variant="subtle"
                size="sm"
                className="w-full"
                onClick={() => onOpenAction('substitute')}
              >
                Asignar suplente
              </Button>
            </div>
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => onOpenAction('cancel')}
                className="text-[12px] font-medium text-danger hover:underline cursor-pointer"
              >
                Cancelar sesión
              </button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
};
