import React from 'react';
import { BottomSheet, Button, Input } from '@/shared/components/ui';

export interface PeriodFormState {
  name: string;
  schoolYear: number;
  startDate: string;
  endDate: string;
}

interface CreatePeriodSheetProps {
  isOpen: boolean;
  onClose: () => void;
  form: PeriodFormState;
  onChange: React.Dispatch<React.SetStateAction<PeriodFormState>>;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  error: string | null;
}

export const CreatePeriodSheet: React.FC<CreatePeriodSheetProps> = ({
  isOpen,
  onClose,
  form,
  onChange,
  onSubmit,
  isSubmitting,
  error,
}) => {
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Crear Periodo Académico">
      <form onSubmit={onSubmit} className="space-y-3">
        <Input
          label="Nombre del Periodo *"
          required
          placeholder="Ej: Primer Periodo 2026"
          value={form.name}
          onChange={(e) => onChange((f) => ({ ...f, name: e.target.value }))}
        />
        <Input
          label="Año Lectivo *"
          type="number"
          min={2020}
          max={2100}
          required
          value={String(form.schoolYear)}
          onChange={(e) => onChange((f) => ({ ...f, schoolYear: Number(e.target.value) }))}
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
            Crear Periodo
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
