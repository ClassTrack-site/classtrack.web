import React, { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { Badge, Button, Card } from '@/shared/components/ui';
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
      <Card className="p-6 space-y-5">
        <div>
          <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
            Periodos académicos ({periods.length})
          </h2>
          <p className="text-[12px] text-text-secondary mt-1">
            El cierre de periodo bloquea toda edición de asistencia en su rango.
          </p>
        </div>

        {periods.length === 0 ? (
          <div className="py-10 text-center text-[13px] text-text-secondary">
            No hay periodos académicos configurados todavía.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {periods.map((p) => (
              <div
                key={p.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-text-primary">
                    {p.name} · Año {p.schoolYear}
                  </p>
                  <p className="text-[12px] text-text-secondary mt-0.5">
                    {String(p.startDate).slice(0, 10)} al {String(p.endDate).slice(0, 10)}
                    {p.reopenReason ? ` · Reabierto: ${p.reopenReason}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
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
              </div>
            ))}
          </div>
        )}
      </Card>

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
