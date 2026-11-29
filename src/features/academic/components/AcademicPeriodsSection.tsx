import React, { useState } from 'react';
import { Badge, Button, InsetGroup, InsetItem } from '@/shared/components/ui';
import { Lock, Unlock, CalendarRange } from 'lucide-react';
import { academicService } from '../services/academic.service';
import type { AcademicPeriodItem } from '../interfaces/academic.types';
import { getApiErrorMessage, getApiErrorStatus } from '@/shared/types/api.types';
import { PeriodActionSheets } from './PeriodActionSheets';

interface AcademicPeriodsSectionProps {
  periods: AcademicPeriodItem[];
  onRefresh: () => Promise<void>;
  onFeedback: (msg: string) => void;
}

export const AcademicPeriodsSection: React.FC<AcademicPeriodsSectionProps> = ({
  periods,
  onRefresh,
  onFeedback,
}) => {
  const [periodToClose, setPeriodToClose] = useState<AcademicPeriodItem | null>(null);
  const [forceWarning, setForceWarning] = useState<string | null>(null);
  const [periodToReopen, setPeriodToReopen] = useState<AcademicPeriodItem | null>(null);
  const [reopenReason, setReopenReason] = useState('');
  const [modalError, setModalError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClosePeriod = async (force: boolean) => {
    if (!periodToClose) return;
    try {
      setIsSubmitting(true);
      setModalError(null);
      const res = await academicService.closePeriod(periodToClose.id, force);
      setPeriodToClose(null);
      setForceWarning(null);
      onFeedback(res.message);
      await onRefresh();
    } catch (err: unknown) {
      if (getApiErrorStatus(err) === 409 && !force) {
        setForceWarning(getApiErrorMessage(err));
      } else {
        setModalError(getApiErrorMessage(err, 'No fue posible cerrar el periodo académico.'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReopenPeriod = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!periodToReopen) return;
    try {
      setIsSubmitting(true);
      setModalError(null);
      const res = await academicService.reopenPeriod(periodToReopen.id, reopenReason.trim());
      setPeriodToReopen(null);
      setReopenReason('');
      onFeedback(res.message);
      await onRefresh();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No fue posible reabrir el periodo académico.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <InsetGroup
        title={`Periodos Académicos (${periods.length})`}
        footer="El cierre de periodo bloquea toda edición de asistencia en su rango (RN-ACA-02)."
      >
        {periods.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">
            No hay periodos académicos configurados todavía.
          </div>
        ) : (
          periods.map((p) => (
            <InsetItem
              key={p.id}
              title={`${p.name} (Año ${p.schoolYear})`}
              subtitle={`Vigencia: ${String(p.startDate).slice(0, 10)} al ${String(p.endDate).slice(0, 10)}${p.reopenReason ? ` • Reabierto: ${p.reopenReason}` : ''}`}
              icon={<CalendarRange className="h-4 w-4" />}
              trailing={
                <div className="flex items-center gap-2">
                  <Badge variant={p.status === 'open' ? 'present' : 'absent'} size="sm">
                    {p.status === 'open' ? 'Abierto' : 'Cerrado'}
                  </Badge>
                  {p.status === 'open' ? (
                    <Button
                      size="sm"
                      variant="outline"
                      leftIcon={<Lock className="h-3.5 w-3.5" />}
                      onClick={() => {
                        setForceWarning(null);
                        setModalError(null);
                        setPeriodToClose(p);
                      }}
                    >
                      Cerrar
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="secondary"
                      leftIcon={<Unlock className="h-3.5 w-3.5" />}
                      onClick={() => {
                        setReopenReason('');
                        setModalError(null);
                        setPeriodToReopen(p);
                      }}
                    >
                      Reabrir
                    </Button>
                  )}
                </div>
              }
            />
          ))
        )}
      </InsetGroup>

      <PeriodActionSheets
        periodToClose={periodToClose}
        forceWarning={forceWarning}
        onCloseCloseSheet={() => {
          setPeriodToClose(null);
          setForceWarning(null);
        }}
        onConfirmClose={(force) => void handleClosePeriod(force)}
        periodToReopen={periodToReopen}
        reopenReason={reopenReason}
        onReopenReasonChange={setReopenReason}
        onCloseReopenSheet={() => setPeriodToReopen(null)}
        onConfirmReopen={handleReopenPeriod}
        modalError={modalError}
        isSubmitting={isSubmitting}
      />
    </>
  );
};
