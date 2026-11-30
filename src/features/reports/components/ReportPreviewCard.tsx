import React from 'react';
import { Check, FileText } from 'lucide-react';
import { Card } from '@/shared/components/ui';

interface ReportPreviewCardProps {
  reportMode: 'group' | 'student';
  schoolName?: string;
  targetTitle: string;
  targetSubtitle: string;
}

const PREVIEW_ROWS = [
  { name: 'Sofía Martínez', p: 18, t: 1, a: 0, e: 1, pct: 100 },
  { name: 'Valentina Restrepo', p: 17, t: 1, a: 2, e: 0, pct: 90 },
  { name: 'Mateo Rodríguez', p: 18, t: 0, a: 1, e: 1, pct: 95 },
];

const HIGHLIGHTS = [
  'Resumen por estudiante y materia',
  'Detalle del periodo seleccionado',
  'Estados de asistencia y porcentaje',
];

export const ReportPreviewCard: React.FC<ReportPreviewCardProps> = ({
  reportMode,
  schoolName = 'Institución ClassTrack',
  targetTitle,
  targetSubtitle,
}) => {
  return (
    <Card className="p-6 space-y-6">
      <div>
        <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
          Qué incluye tu reporte
        </h2>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-primary mt-2">
          {reportMode === 'group' ? 'CONSOLIDADO DE ASISTENCIA' : 'BOLETÍN INDIVIDUAL'}
        </p>
      </div>

      <div className="rounded-[14px] border border-border p-5 space-y-4">
        <div className="space-y-2.5">
          <FileText className="h-6 w-6 text-primary" aria-hidden="true" />
          <div>
            <p className="text-[15px] font-semibold text-text-primary">{schoolName}</p>
            <p className="text-[11px] text-text-secondary mt-0.5">
              {targetTitle} · {targetSubtitle}
            </p>
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="space-y-2 text-[11px]">
          <div className="grid grid-cols-12 font-semibold text-text-primary pb-1">
            <span className="col-span-6">Estudiante</span>
            <span className="col-span-1 text-center">P</span>
            <span className="col-span-1 text-center">T</span>
            <span className="col-span-1 text-center">A</span>
            <span className="col-span-1 text-center">E</span>
            <span className="col-span-2 text-right">%</span>
          </div>

          {PREVIEW_ROWS.map((row) => (
            <div key={row.name} className="grid grid-cols-12 text-text-secondary py-1 tabular-nums">
              <span className="col-span-6 truncate">{row.name}</span>
              <span className="col-span-1 text-center">{row.p}</span>
              <span className="col-span-1 text-center">{row.t}</span>
              <span className="col-span-1 text-center">{row.a}</span>
              <span className="col-span-1 text-center">{row.e}</span>
              <span className="col-span-2 text-right">{row.pct}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-[15px] font-semibold text-text-primary">Datos que aportan contexto.</p>
        <div className="space-y-2.5">
          {HIGHLIGHTS.map((item) => (
            <div key={item} className="flex items-center gap-2.5 text-[12px] text-text-body">
              <Check className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
