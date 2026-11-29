import React from 'react';
import { Button, Input, Select } from '@/shared/components/ui';
import type { ClassroomItem } from '@/features/academic';

interface SessionRescheduleFormProps {
  classrooms: ClassroomItem[];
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
  onSubmit: (e: React.FormEvent) => void;
  modalError: string | null;
  isSubmitting: boolean;
}

export const SessionRescheduleForm: React.FC<SessionRescheduleFormProps> = ({
  classrooms,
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
  onSubmit,
  modalError,
  isSubmitting,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Input
        label="Nueva Fecha *"
        type="date"
        required
        value={resDate}
        onChange={(e) => onResDateChange(e.target.value)}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Hora Inicio (HH:mm) *"
          type="time"
          required
          value={resStart}
          onChange={(e) => onResStartChange(e.target.value)}
        />
        <Input
          label="Hora Fin (HH:mm) *"
          type="time"
          required
          value={resEnd}
          onChange={(e) => onResEndChange(e.target.value)}
        />
      </div>
      <Select
        label="Aula Física"
        value={resClassroomId}
        onChange={(e) => onResClassroomIdChange(e.target.value)}
        options={classrooms.map((c) => ({
          value: c.id,
          label: `${c.name} (Cap: ${c.capacity})`,
        }))}
      />
      <Input
        label="Motivo de Reprogramación (mín. 5 caracteres) *"
        required
        minLength={5}
        placeholder="Ej: Jornada institucional extraordinaria"
        value={resReason}
        onChange={(e) => onResReasonChange(e.target.value)}
      />
      {modalError && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
          {modalError}
        </div>
      )}
      <Button type="submit" variant="primary" className="w-full" isLoading={isSubmitting}>
        Confirmar Reprogramación
      </Button>
    </form>
  );
};
