import React from 'react';
import { Badge, Card } from '@/shared/components/ui';
import type { CalendarEventItem } from '@/features/academic';

interface StudentUpcomingEventsCardProps {
  events: CalendarEventItem[];
}

function formatCalendarBadge(dateIso: string): string {
  const d = new Date(`${String(dateIso).slice(0, 10)}T12:00:00`);
  if (Number.isNaN(d.getTime())) return String(dateIso).slice(0, 10);
  const month = d.toLocaleDateString('es-CO', { month: 'short' }).replace('.', '').toUpperCase();
  return `${d.getDate()} ${month}`;
}

export const StudentUpcomingEventsCard: React.FC<StudentUpcomingEventsCardProps> = ({
  events,
}) => {
  return (
    <Card className="p-6 space-y-4">
      <div>
        <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
          También en tu calendario
        </h2>
        <p className="text-[12px] text-text-secondary mt-1">Próximos eventos del colegio</p>
      </div>

      {events.length === 0 ? (
        <p className="py-6 text-[13px] text-text-secondary">No hay eventos próximos programados.</p>
      ) : (
        <div className="divide-y divide-border-subtle">
          {events.slice(0, 4).map((ev) => (
            <div key={ev.id} className="py-3.5 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                  {formatCalendarBadge(ev.startDate)}
                </span>
                <Badge variant={ev.isNonTeachingDay ? 'warning' : 'neutral'} size="sm">
                  {ev.isNonTeachingDay ? 'No lectivo' : ev.type}
                </Badge>
              </div>
              <p className="text-[14px] font-medium text-text-primary">{ev.name}</p>
              <p className="text-[12px] text-text-secondary">
                {ev.isNonTeachingDay ? 'No hay clases' : 'Actividad institucional'}
              </p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
