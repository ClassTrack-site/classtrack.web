import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Badge, Card } from '@/shared/components/ui';
import type { BulkImportResponse } from '../interfaces/imports.types';

interface ImportValidationPanelProps {
  result: BulkImportResponse | null;
  errorMsg: string | null;
}

export const ImportValidationPanel: React.FC<ImportValidationPanelProps> = ({
  result,
  errorMsg,
}) => {
  const hasErrors = Boolean((result && !result.success) || errorMsg);
  const validationErrors = result?.errors || [];

  return (
    <Card className="p-6 space-y-5">
      <div className="space-y-2.5">
        <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
          Resultado de validación
        </h2>
        {result?.success ? (
          <Badge variant="present" size="sm">
            Importación aplicada
          </Badge>
        ) : hasErrors ? (
          <Badge variant="absent" size="sm">
            Requiere correcciones
          </Badge>
        ) : (
          <Badge variant="neutral" size="sm">
            Esperando archivo
          </Badge>
        )}
      </div>

      {result?.success ? (
        <div className="p-4 rounded-[12px] bg-success-soft space-y-1.5">
          <div className="flex items-center gap-2 text-success font-semibold text-[13px]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Carga masiva completada</span>
          </div>
          <p className="text-[12px] text-text-body leading-relaxed">
            {result.message ||
              `Se procesaron exitosamente ${result.importedCount} de ${result.totalRows} registros.`}
          </p>
        </div>
      ) : hasErrors ? (
        <div className="space-y-4">
          <div>
            <p className="text-[15px] font-semibold text-text-primary">
              No se importó ningún registro.
            </p>
            <p className="text-[12px] text-text-secondary mt-1.5 leading-relaxed">
              {errorMsg ||
                result?.message ||
                'Corrige los errores indicados y vuelve a cargar el archivo. No se aplicaron cambios parciales.'}
            </p>
          </div>

          {validationErrors.length > 0 && (
            <div>
              <div className="bg-surface-subtle rounded-[8px] px-3 py-2 grid grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
                <span className="col-span-2">FILA</span>
                <span className="col-span-10">DETALLE</span>
              </div>
              <div className="divide-y divide-border max-h-[260px] overflow-y-auto">
                {validationErrors.map((err, idx) => (
                  <div
                    key={`${err.row}-${idx}`}
                    className="px-3 py-3 grid grid-cols-12 items-start gap-2 text-[12px]"
                  >
                    <span className="col-span-2 font-semibold text-danger tabular-nums">
                      {err.row}
                    </span>
                    <span className="col-span-10 text-text-body">{err.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="py-4 text-[13px] text-text-secondary leading-relaxed">
          Sube tu archivo `.xlsx` en el panel izquierdo para validar estructura, duplicados y
          reglas institucionales antes de confirmar cambios.
        </div>
      )}

      <div className="bg-surface-subtle rounded-[12px] p-4 space-y-1">
        <p className="text-[12px] font-semibold text-text-primary">Todo o nada</p>
        <p className="text-[11px] text-text-secondary">
          Tu información permanece consistente en toda la transacción.
        </p>
      </div>
    </Card>
  );
};
