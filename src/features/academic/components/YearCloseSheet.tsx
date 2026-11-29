import React, { useState } from 'react';
import { BottomSheet, Button, Input, Select } from '@/shared/components/ui';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { academicService } from '../services/academic.service';
import type { AcademicGroup, CloseAcademicYearResponse } from '../interfaces/academic.types';
import { getApiErrorMessage } from '@/shared/types/api.types';

interface YearCloseSheetProps {
  isOpen: boolean;
  groups: AcademicGroup[];
  onClose: () => void;
  onSuccess: (result: CloseAcademicYearResponse) => Promise<void>;
}

export const YearCloseSheet: React.FC<YearCloseSheetProps> = ({
  isOpen,
  groups,
  onClose,
  onSuccess,
}) => {
  const year = new Date().getFullYear();
  const [closingDate, setClosingDate] = useState(`${year}-11-30`);
  const [nextStartDate, setNextStartDate] = useState(`${year + 1}-02-01`);
  const [graduatedIds, setGraduatedIds] = useState<string[]>([]);
  const [promotions, setPromotions] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleGraduated = (groupId: string) => {
    setGraduatedIds((prev) =>
      prev.includes(groupId) ? prev.filter((id) => id !== groupId) : [...prev, groupId],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      setError(null);

      const promotionList = Object.entries(promotions)
        .filter(([fromGroupId, toGroupId]) => Boolean(toGroupId) && !graduatedIds.includes(fromGroupId))
        .map(([fromGroupId, toGroupId]) => ({ fromGroupId, toGroupId }));

      const res = await academicService.closeAcademicYear({
        closingDate,
        nextStartDate: nextStartDate || undefined,
        promotions: promotionList.length > 0 ? promotionList : undefined,
        graduatedGroupIds: graduatedIds.length > 0 ? graduatedIds : undefined,
      });
      await onSuccess(res);
      onClose();
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Error al ejecutar cierre de año lectivo.'));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Cierre de Año Lectivo y Promoción"
      subtitle="Cierra matrículas activas, marca grupos egresados (RN-VID-05) y promueve estudiantes"
      maxHeight="max-h-[90vh]"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>
            Esta operación cierra todas las matrículas activas en la fecha indicada y genera nuevas matrículas para los grupos promovidos.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Fecha de Cierre *"
            type="date"
            required
            value={closingDate}
            onChange={(e) => setClosingDate(e.target.value)}
          />
          <Input
            label="Inicio Próximo Año Lectivo"
            type="date"
            value={nextStartDate}
            onChange={(e) => setNextStartDate(e.target.value)}
          />
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          <p className="text-xs font-bold text-slate-700">
            Configuración por Grupo (Egreso o Promoción):
          </p>
          {groups.map((g) => {
            const isGraduated = graduatedIds.includes(g.id);
            return (
              <div
                key={g.id}
                className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-800">
                    {g.name} (Año {g.schoolYear})
                  </span>
                  <label className="flex items-center gap-1.5 text-emerald-700 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isGraduated}
                      onChange={() => toggleGraduated(g.id)}
                      className="rounded border-slate-300"
                    />
                    Último grado (Egresan)
                  </label>
                </div>
                {!isGraduated && (
                  <Select
                    label="Promover estudiantes hacia:"
                    value={promotions[g.id] || ''}
                    onChange={(e) =>
                      setPromotions((prev) => ({ ...prev, [g.id]: e.target.value }))
                    }
                    options={[
                      { value: '', label: 'Sin promoción automática' },
                      ...groups
                        .filter((dest) => dest.id !== g.id)
                        .map((dest) => ({
                          value: dest.id,
                          label: `${dest.name} (Año ${dest.schoolYear})`,
                        })),
                    ]}
                  />
                )}
              </div>
            );
          })}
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
          <Button
            type="submit"
            variant="primary"
            className="flex-1"
            isLoading={isSaving}
            leftIcon={<CheckCircle2 className="h-4 w-4" />}
          >
            Ejecutar Cierre Anual
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
