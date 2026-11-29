import React from 'react';
import { BottomSheet, Button, Input, Select } from '@/shared/components/ui';
import type { CalendarEventItem, CalendarEventType } from '../interfaces/academic.types';

export interface CalendarEventFormState {
  name: string;
  type: CalendarEventType;
  startDate: string;
  endDate: string;
  isNonTeachingDay: boolean;
}

interface CalendarEventSheetProps {
  editingEvent: CalendarEventItem | 'new' | null;
  onClose: () => void;
  form: CalendarEventFormState;
  onChange: React.Dispatch<React.SetStateAction<CalendarEventFormState>>;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  error: string | null;
}

export const CalendarEventSheet: React.FC<CalendarEventSheetProps> = ({
  editingEvent,
  onClose,
  form,
  onChange,
  onSubmit,
  isSubmitting,
  error,
}) => {
  return (
    <BottomSheet
      isOpen={!!editingEvent}
      onClose={onClose}
      title={editingEvent === 'new' ? 'Nuevo Evento de Calendario' : 'Editar Evento'}
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Input
          label="Nombre del Evento *"
          required
          placeholder="Ej: Semana Santa / Día del Trabajo"
          value={form.name}
          onChange={(e) => onChange((f) => ({ ...f, name: e.target.value }))}
        />
        <Select
          label="Tipo de Evento *"
          value={form.type}
          onChange={(e) => onChange((f) => ({ ...f, type: e.target.value as CalendarEventType }))}
          options={[
            { value: 'holiday', label: 'Festivo (holiday)' },
            { value: 'vacation', label: 'Vacaciones (vacation)' },
            { value: 'pedagogical_day', label: 'Jornada Pedagógica (pedagogical_day)' },
            { value: 'period', label: 'Hito de Periodo (period)' },
          ]}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Fecha Inicio *"
            type="date"
            required
            value={form.startDate}
            onChange={(e) => onChange((f) => ({ ...f, startDate: e.target.value }))}
          />
          <Input
            label="Fecha Fin *"
            type="date"
            required
            value={form.endDate}
            onChange={(e) => onChange((f) => ({ ...f, endDate: e.target.value }))}
          />
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-700 font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={form.isNonTeachingDay}
            onChange={(e) => onChange((f) => ({ ...f, isNonTeachingDay: e.target.checked }))}
            className="rounded border-slate-300"
          />
          Es día no lectivo (cancela sesiones programadas sin asistencia en ese rango)
        </label>
        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
            {error}
          </div>
        )}
        <div className="flex gap-2 pt-2">
          <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" className="flex-1" isLoading={isSubmitting}>
            Guardar Evento
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
