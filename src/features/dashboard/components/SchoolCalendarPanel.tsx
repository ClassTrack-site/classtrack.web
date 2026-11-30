import React from 'react';
import { Card } from '@/shared/components/ui';
import type { CalendarEventItem } from '@/features/academic';

interface SchoolCalendarPanelProps {
  events: CalendarEventItem[];
}

function formatEventDayMonth(dateIso: string): { day: string; month: string; weekday: string } {
  const parsed = new Date(`${dateIso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return { day: '--', month: '', weekday: '' };
  return {
    day: String(parsed.getDate()).padStart(2, '0'),
    month: parsed.toLocaleDateString('es-CO', { month: 'short' }).replace('.', '').toUpperCase(),
    weekday: parsed.toLocaleDateString('es-CO', { weekday: 'long' }),
  };
}

export const SchoolCalendarPanel: React.FC<SchoolCalendarPanelProps> = ({ events }) => {
  return (
    <Card className="p-5 sm:p-6 flex flex-col justify-between gap-5">
      <div>
        <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
          El colegio, en sintonía.
        </h2>
        <p className="text-[12px] text-text-secondary mt-1 mb-4">Calendario institucional</p>

        {events.length === 0 ? (
          <div className="py-8 text-center text-xs text-text-secondary">
            No hay eventos próximos registrados en el calendario.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {events.map((ev) => {
              const dateParts = formatEventDayMonth(ev.startDate);
              return (
                <div key={ev.id} className="py-3.5 flex items-center gap-3.5">
                  <div className="w-[52px] h-[56px] rounded-[12px] bg-surface-subtle flex flex-col items-center justify-center shrink-0">
                    <span className="text-[20px] font-semibold text-primary leading-none tabular-nums">
                      {dateParts.day}
                    </span>
                    <span className="text-[9px] font-semibold text-text-secondary mt-1">
                      {dateParts.month}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-text-primary truncate">{ev.name}</p>
                    <p className="text-[11px] text-text-secondary capitalize truncate mt-0.5">
                      {dateParts.weekday} · {ev.isNonTeachingDay ? 'No lectivo' : 'Actividad'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="bg-primary-tint rounded-[12px] p-4">
        <p className="text-[12px] font-semibold text-primary-hover">
          Cada registro hace la diferencia.
        </p>
        <p className="text-[11px] text-accent-ink-muted mt-1">
          Revisa la asistencia desde cada sesión.
        </p>
      </div>
    </Card>
  );
};
