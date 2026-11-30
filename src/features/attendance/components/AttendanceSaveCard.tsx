import React from 'react';
import { Loader2 } from 'lucide-react';
import { Button, Card, Input } from '@/shared/components/ui';

interface AttendanceSaveCardProps {
  unregisteredCount: number;
  showAuditReasonInput: boolean;
  auditReason: string;
  onAuditReasonChange: (value: string) => void;
  isSaving: boolean;
  onSave: () => void;
}

export const AttendanceSaveCard: React.FC<AttendanceSaveCardProps> = ({
  unregisteredCount,
  showAuditReasonInput,
  auditReason,
  onAuditReasonChange,
  isSaving,
  onSave,
}) => {
  return (
    <Card className="p-5 sm:p-6 space-y-4">
      <div className="rounded-[10px] bg-warning-soft px-4 py-2.5 text-[12px] font-medium text-warning">
        {unregisteredCount > 0
          ? `Importante: los ${unregisteredCount} estudiantes sin registrar se guardarán como presentes.`
          : 'Importante: todos los estudiantes tienen estado asignado para esta sesión.'}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex-1">
          {showAuditReasonInput ? (
            <Input
              compact
              label="Motivo general de la corrección (si aplica)"
              placeholder="Escribe el motivo para conservar la trazabilidad"
              value={auditReason}
              onChange={(e) => onAuditReasonChange(e.target.value)}
            />
          ) : (
            <p className="text-[12px] text-text-secondary">
              Cambios registrados con trazabilidad en auditoría institucional.
            </p>
          )}
        </div>

        <Button
          type="button"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto sm:min-w-[218px]"
          disabled={isSaving}
          onClick={onSave}
          leftIcon={isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : undefined}
        >
          {isSaving ? 'Guardando...' : 'Guardar asistencia'}
        </Button>
      </div>
    </Card>
  );
};
