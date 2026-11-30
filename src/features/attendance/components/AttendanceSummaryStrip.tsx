import React from 'react';
import { Card } from '@/shared/components/ui';

interface AttendanceSummaryStripProps {
  totalStudents: number;
  presents: number;
  lates: number;
  absents: number;
  excused: number;
  attendancePercentage: number;
}

export const AttendanceSummaryStrip: React.FC<AttendanceSummaryStripProps> = ({
  totalStudents,
  presents,
  lates,
  absents,
  excused,
  attendancePercentage,
}) => {
  return (
    <div className="space-y-3">
      {/* Encabezado compacto móvil (Figma 20 · Móvil — Asistencia) */}
      <div className="flex items-center justify-between text-[13px] sm:hidden">
        <span className="font-medium text-text-primary">{totalStudents} estudiantes</span>
        <span className="font-semibold text-primary tabular-nums">
          {attendancePercentage.toFixed(1).replace('.', ',')} % asistencia
        </span>
      </div>

      {/* Tarjetas métricas (Figma 16 · Planilla de asistencia) */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5 sm:gap-3.5">
        <Card className="hidden sm:flex flex-col justify-between p-4 min-h-[110px]">
          <p className="text-[32px] font-semibold text-text-primary leading-none tabular-nums">
            {totalStudents}
          </p>
          <p className="text-[12px] text-text-secondary mt-3">Estudiantes</p>
        </Card>

        <Card className="p-3 sm:p-4 flex flex-col justify-between min-h-[78px] sm:min-h-[110px]">
          <p className="text-[24px] sm:text-[32px] font-semibold text-success leading-none tabular-nums">
            {presents}
          </p>
          <p className="text-[11px] sm:text-[12px] text-text-secondary mt-2">Presentes</p>
        </Card>

        <Card className="p-3 sm:p-4 flex flex-col justify-between min-h-[78px] sm:min-h-[110px]">
          <p className="text-[24px] sm:text-[32px] font-semibold text-warning leading-none tabular-nums">
            {lates}
          </p>
          <p className="text-[11px] sm:text-[12px] text-text-secondary mt-2">Tardes</p>
        </Card>

        <Card className="p-3 sm:p-4 flex flex-col justify-between min-h-[78px] sm:min-h-[110px]">
          <p className="text-[24px] sm:text-[32px] font-semibold text-danger leading-none tabular-nums">
            {absents}
          </p>
          <p className="text-[11px] sm:text-[12px] text-text-secondary mt-2">Ausente</p>
        </Card>

        <Card className="p-3 sm:p-4 flex flex-col justify-between min-h-[78px] sm:min-h-[110px]">
          <p className="text-[24px] sm:text-[32px] font-semibold text-purple leading-none tabular-nums">
            {excused}
          </p>
          <p className="text-[11px] sm:text-[12px] text-text-secondary mt-2">Excusa</p>
        </Card>

        <Card
          tone="primary"
          className="hidden sm:flex sm:col-span-2 flex-col justify-between p-4 min-h-[110px]"
        >
          <p className="text-[32px] font-semibold text-on-primary leading-none tabular-nums">
            {attendancePercentage.toFixed(1).replace('.', ',')} %
          </p>
          <p className="text-[12px] text-on-primary-soft mt-3">Asistencia de la sesión</p>
        </Card>
      </div>
    </div>
  );
};
