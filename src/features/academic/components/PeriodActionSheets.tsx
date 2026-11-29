import React from 'react';
import { BottomSheet, Button, Input } from '@/shared/components/ui';
import { AlertTriangle } from 'lucide-react';
import type { AcademicPeriodItem } from '../interfaces/academic.types';

interface PeriodActionSheetsProps {
  periodToClose: AcademicPeriodItem | null;
  forceWarning: string | null;
  onCloseCloseSheet: () => void;
  onConfirmClose: (force: boolean) => void;
  periodToReopen: AcademicPeriodItem | null;
  reopenReason: string;
  onReopenReasonChange: (value: string) => void;
  onCloseReopenSheet: () => void;
  onConfirmReopen: (e: React.FormEvent) => void;
  modalError: string | null;
  isSubmitting: boolean;
}

export const PeriodActionSheets: React.FC<PeriodActionSheetsProps> = ({
  periodToClose,
  forceWarning,
  onCloseCloseSheet,
  onConfirmClose,
  periodToReopen,
  reopenReason,
  onReopenReasonChange,
  onCloseReopenSheet,
  onConfirmReopen,
  modalError,
  isSubmitting,
}) => {
  return (
    <>
      <BottomSheet
        isOpen={!!periodToClose}
        onClose={onCloseCloseSheet}
        title={`Cerrar ${periodToClose?.name || 'Periodo'}`}
        subtitle="Congela todos los registros de asistencia en el rango del periodo"
      >
        <div className="space-y-4 text-xs">
          {forceWarning ? (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl space-y-2 text-amber-900">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                <p className="font-semibold">{forceWarning}</p>
              </div>
              <p className="text-amber-700">
                Si confirmas el cierre forzado (`force=true`), el periodo quedará bloqueado inmediatamente.
              </p>
            </div>
          ) : (
            <p className="text-slate-600">
              Se verificará si existen sesiones con asistencia pendiente o dentro de la ventana activa de 72 horas antes de cerrar.
            </p>
          )}

          {modalError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700">
              {modalError}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onCloseCloseSheet}
            >
              Cancelar
            </Button>
            {forceWarning ? (
              <Button
                type="button"
                variant="danger"
                className="flex-1"
                isLoading={isSubmitting}
                onClick={() => onConfirmClose(true)}
              >
                Forzar Cierre
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                className="flex-1"
                isLoading={isSubmitting}
                onClick={() => onConfirmClose(false)}
              >
                Validar y Cerrar
              </Button>
            )}
          </div>
        </div>
      </BottomSheet>

      <BottomSheet
        isOpen={!!periodToReopen}
        onClose={onCloseReopenSheet}
        title={`Reabrir ${periodToReopen?.name || 'Periodo'}`}
        subtitle="Habilita temporalmente modificaciones excepcionales (auditoría obligatoria)"
      >
        <form onSubmit={onConfirmReopen} className="space-y-3">
          <Input
            label="Motivo de Reapertura (mín. 5 caracteres) *"
            required
            minLength={5}
            placeholder="Ej: Corrección extraordinaria autorizada por rectoría"
            value={reopenReason}
            onChange={(e) => onReopenReasonChange(e.target.value)}
          />
          {modalError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
              {modalError}
            </div>
          )}
          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onCloseReopenSheet}
            >
              Cancelar
            </Button>
            <Button type="submit" variant="primary" className="flex-1" isLoading={isSubmitting}>
              Reabrir Periodo
            </Button>
          </div>
        </form>
      </BottomSheet>
    </>
  );
};
