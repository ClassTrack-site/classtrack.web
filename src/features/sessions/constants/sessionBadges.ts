import type { SessionItem } from '../interfaces/sessions.types';

export const SESSION_BADGE: Record<
  SessionItem['status'],
  { label: string; variant: 'sky' | 'present' | 'absent' | 'warning' }
> = {
  scheduled: { label: 'Programada', variant: 'sky' },
  completed: { label: 'Completada', variant: 'present' },
  cancelled: { label: 'Cancelada', variant: 'absent' },
  rescheduled: { label: 'Reprogramada', variant: 'warning' },
};
