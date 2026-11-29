import React from 'react';
import { BottomSheet, Button, Input, Select } from '@/shared/components/ui';
import type { AcademicGroup } from '@/features/academic';

interface GenerateSessionsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  genStart: string;
  onGenStartChange: (value: string) => void;
  genEnd: string;
  onGenEndChange: (value: string) => void;
  genGroupId: string;
  onGenGroupIdChange: (value: string) => void;
  groups: AcademicGroup[];
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  modalError: string | null;
}

export const GenerateSessionsSheet: React.FC<GenerateSessionsSheetProps> = ({
  isOpen,
  onClose,
  genStart,
  onGenStartChange,
  genEnd,
  onGenEndChange,
  genGroupId,
  onGenGroupIdChange,
  groups,
  onSubmit,
  isSubmitting,
  modalError,
}) => {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Proyectar Sesiones de Clase"
      subtitle="Respeta días no lectivos del calendario y periodos académicos abiertos"
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Fecha Inicial *"
            type="date"
            required
            value={genStart}
            onChange={(e) => onGenStartChange(e.target.value)}
          />
          <Input
            label="Fecha Final *"
            type="date"
            required
            value={genEnd}
            onChange={(e) => onGenEndChange(e.target.value)}
          />
        </div>
        <Select
          label="Filtrar por Grupo (Opcional)"
          value={genGroupId}
          onChange={(e) => onGenGroupIdChange(e.target.value)}
          options={[
            { value: '', label: 'Todos los grupos activos' },
            ...groups.map((g) => ({ value: g.id, label: g.name })),
          ]}
        />
        {modalError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
            {modalError}
          </div>
        )}
        <div className="flex gap-2 pt-2">
          <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" className="flex-1" isLoading={isSubmitting}>
            Generar Sesiones
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
