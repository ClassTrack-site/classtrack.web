import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Badge, Card, PaginationBar } from '@/shared/components/ui';
import type { PaginationMeta } from '@/shared/types/api.types';
import { SESSION_BADGE } from '../constants/sessionBadges';
import type { SessionItem } from '../interfaces/sessions.types';

interface SessionsTableCardProps {
  title: string;
  sessions: SessionItem[];
  meta: PaginationMeta | null;
  selectedSessionId?: string;
  onSelectSession: (sessionId: string) => void;
  onPageChange: (page: number) => void;
}

export const SessionsTableCard: React.FC<SessionsTableCardProps> = ({
  title,
  sessions,
  meta,
  selectedSessionId,
  onSelectSession,
  onPageChange,
}) => {
  const total = meta?.total ?? sessions.length;

  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div>
        <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">{title}</h2>
        <p className="text-[12px] text-text-secondary mt-1">
          {total} {total === 1 ? 'sesión encontrada' : 'sesiones encontradas'}
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[540px]">
          <div className="bg-surface-subtle rounded-[8px] px-3.5 py-2.5 grid grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
            <span className="col-span-3">HORA</span>
            <span className="col-span-6">SESIÓN</span>
            <span className="col-span-3">ESTADO</span>
          </div>

          <div className="divide-y divide-border mt-1">
            {sessions.map((ses) => {
              const badge = SESSION_BADGE[ses.status];
              const isSelected = selectedSessionId === ses.id;
              return (
                <button
                  key={ses.id}
                  type="button"
                  onClick={() => onSelectSession(ses.id)}
                  className={`w-full px-3.5 py-3.5 grid grid-cols-12 items-center gap-2 text-left rounded-[10px] transition-colors cursor-pointer ${
                    isSelected ? 'bg-primary-tint' : 'hover:bg-surface-subtle/70'
                  }`}
                >
                  <div className="col-span-3 min-w-0">
                    <p className="text-[12px] font-medium text-text-body tabular-nums">
                      {ses.startTime.slice(0, 5)}–{ses.endTime.slice(0, 5)}
                    </p>
                    <p className="text-[10px] text-text-secondary mt-0.5">
                      {String(ses.date).slice(0, 10)}
                    </p>
                  </div>

                  <div className="col-span-6 min-w-0">
                    <p className="text-[14px] font-medium text-text-primary truncate">
                      {ses.subjectName} · {ses.groupName}
                    </p>
                    <p className="text-[11px] text-text-secondary truncate mt-0.5">
                      {ses.teacherFirstName} {ses.teacherLastName} · {ses.classroomName}
                      {ses.substituteTeacherId ? ' · Con suplente' : ''}
                    </p>
                  </div>

                  <div className="col-span-3 flex items-center justify-between gap-2">
                    <Badge variant={badge.variant} size="sm">
                      {badge.label}
                    </Badge>
                    <ChevronRight className="h-4 w-4 text-text-muted shrink-0" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <PaginationBar
        page={meta?.page ?? 1}
        totalPages={meta?.totalPages ?? 1}
        total={total}
        pageSize={meta?.limit ?? 20}
        itemLabel="sesiones"
        onPageChange={onPageChange}
      />
    </Card>
  );
};
