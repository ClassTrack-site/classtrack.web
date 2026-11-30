import React from 'react';
import { Badge, Button, Card } from '@/shared/components/ui';
import type { SessionItem } from '../interfaces/sessions.types';

interface TeacherSessionHeroCardProps {
  session: SessionItem;
  rangeMode: 'today' | 'window72h';
  isSubstitute: boolean;
  onOpenAttendance: () => void;
}

export const TeacherSessionHeroCard: React.FC<TeacherSessionHeroCardProps> = ({
  session,
  rangeMode,
  isSubstitute,
  onOpenAttendance,
}) => {
  return (
    <Card tone="soft-blue" className="p-6 sm:p-7 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-primary-hover">
          {rangeMode === 'today' ? 'PRIMERA CLASE DEL DÍA' : 'SESIÓN DESTACADA'}
        </p>
        <div className="flex items-center gap-2">
          {isSubstitute && (
            <Badge variant="excused" size="sm">
              Suplencia
            </Badge>
          )}
          <span className="px-2.5 py-1 rounded-[8px] bg-surface text-primary-hover text-[11px] font-medium">
            {session.status === 'completed' ? 'Completada' : 'Programada'}
          </span>
        </div>
      </div>

      <div>
        <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-accent-ink leading-tight">
          {session.subjectName}
        </h2>
        <p className="text-[14px] text-accent-ink-muted mt-1.5">
          {session.groupName} · {session.classroomName}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-[22px] sm:text-[24px] font-medium text-accent-ink tabular-nums">
          {session.startTime.slice(0, 5)}–{session.endTime.slice(0, 5)}
        </p>
        <Button variant="primary" className="w-full sm:w-auto px-6" onClick={onOpenAttendance}>
          Abrir planilla →
        </Button>
      </div>
    </Card>
  );
};
