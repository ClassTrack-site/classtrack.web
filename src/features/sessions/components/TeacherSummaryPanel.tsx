import React from 'react';
import { Button, Card } from '@/shared/components/ui';

interface TeacherSummaryPanelProps {
  sessionCount: number;
  totalHours: number;
  rangeMode: 'today' | 'window72h';
  timezoneLabel: string;
  onGoToSchedule: () => void;
}

export const TeacherSummaryPanel: React.FC<TeacherSummaryPanelProps> = ({
  sessionCount,
  totalHours,
  rangeMode,
  timezoneLabel,
  onGoToSchedule,
}) => {
  return (
    <Card className="p-6 space-y-6">
      <div>
        <h2 className="text-[21px] font-semibold text-text-primary tracking-tight">
          Enfócate en enseñar.
        </h2>
        <p className="text-[13px] text-text-secondary mt-1">Tu día, organizado.</p>
      </div>

      <div className="bg-surface-subtle rounded-[14px] p-5 grid grid-cols-2 divide-x divide-border-strong">
        <div className="pr-4">
          <p className="text-[28px] font-semibold text-text-primary tabular-nums leading-none">
            {sessionCount}
          </p>
          <p className="text-[11px] text-text-secondary mt-2">
            {rangeMode === 'today' ? 'clases de hoy' : 'clases en 72h'}
          </p>
        </div>
        <div className="pl-5">
          <p className="text-[28px] font-semibold text-text-primary tabular-nums leading-none">
            {totalHours} h
          </p>
          <p className="text-[11px] text-text-secondary mt-2">de clase</p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-[16px] font-semibold text-text-primary">Tu ventana de registro</p>
        <p className="text-[13px] text-text-secondary leading-relaxed">
          Registra o ajusta la asistencia dentro de las 72 horas siguientes al inicio de cada
          sesión.
        </p>
      </div>

      <div className="h-px bg-border-subtle" />

      <div className="space-y-2">
        <p className="text-[14px] font-medium text-text-primary">¿Necesitas una corrección?</p>
        <p className="text-[13px] text-text-secondary leading-relaxed">
          Si el plazo terminó o el periodo está cerrado, consulta al administrador del colegio.
        </p>
      </div>

      <div className="space-y-3 pt-1">
        <Button variant="subtle" className="w-full justify-start" onClick={onGoToSchedule}>
          Consultar mi horario
        </Button>
        <p className="text-[11px] text-text-secondary">Zona horaria: {timezoneLabel}</p>
      </div>
    </Card>
  );
};
