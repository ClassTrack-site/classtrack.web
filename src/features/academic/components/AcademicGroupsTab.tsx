import React from 'react';
import { Badge, Button, Card } from '@/shared/components/ui';
import type { AcademicGroup, AcademicPeriodItem } from '../interfaces/academic.types';

interface AcademicGroupsTabProps {
  groups: AcademicGroup[];
  periods: AcademicPeriodItem[];
  onSelectGroup: (groupId: string) => void;
  onGoToPeriods: () => void;
  onOpenYearClose: () => void;
}

function computePeriodProgress(startDate: string, endDate: string): number {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  const now = Date.now();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0;
  const pct = Math.round(((now - start) / (end - start)) * 100);
  return Math.max(0, Math.min(100, pct));
}

function formatShortPeriodRange(startDate: string, endDate: string): string {
  const s = new Date(`${String(startDate).slice(0, 10)}T12:00:00`);
  const e = new Date(`${String(endDate).slice(0, 10)}T12:00:00`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) {
    return `${String(startDate).slice(0, 10)} – ${String(endDate).slice(0, 10)}`;
  }
  const fmt = (d: Date) =>
    d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long' });
  return `${fmt(s)} – ${fmt(e)}`;
}

export const AcademicGroupsTab: React.FC<AcademicGroupsTabProps> = ({
  groups,
  periods,
  onSelectGroup,
  onGoToPeriods,
  onOpenYearClose,
}) => {
  const featuredPeriod = periods.find((p) => p.status === 'open') || periods[0];
  const progress = featuredPeriod
    ? computePeriodProgress(featuredPeriod.startDate, featuredPeriod.endDate)
    : 0;

  return (
    <div className="space-y-6">
      {groups.length === 0 ? (
        <Card className="p-10 text-center text-[13px] text-text-secondary">
          No hay grupos académicos creados para el año seleccionado.
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((group) => (
            <Card key={group.id} className="p-6 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-[28px] font-semibold tracking-tight text-text-primary leading-none">
                      {group.name}
                    </h2>
                    <p className="text-[11px] text-text-secondary mt-2">
                      Grado {group.grade} · Año {group.schoolYear}
                    </p>
                  </div>
                  <Badge variant="present" size="sm">
                    Activo
                  </Badge>
                </div>

                <div>
                  <p className="text-[11px] text-text-secondary">Dirección de grupo</p>
                  <p className="text-[14px] font-medium text-text-primary mt-1 truncate">
                    {group.directorFirstName
                      ? `${group.directorFirstName} ${group.directorLastName}`
                      : 'Sin asignar'}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex items-center justify-between text-[12px]">
                <span className="text-text-secondary">
                  {group.studentCount} {group.studentCount === 1 ? 'estudiante' : 'estudiantes'}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectGroup(group.id)}
                  className="font-medium text-primary hover:underline cursor-pointer"
                >
                  Ver grupo →
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Tarjeta resumen del periodo activo y cierre anual (Figma 08) */}
      <Card className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 flex-1">
          <h3 className="text-[19px] font-semibold text-text-primary tracking-tight">
            El año, bien encaminado.
          </h3>

          {featuredPeriod ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <p className="text-[14px] font-medium text-text-primary">
                  {featuredPeriod.name} · {featuredPeriod.schoolYear}
                </p>
                <p className="text-[12px] text-text-secondary mt-1">
                  {formatShortPeriodRange(featuredPeriod.startDate, featuredPeriod.endDate)}
                </p>
              </div>

              <div className="space-y-2.5 max-w-[300px]">
                <Badge variant={featuredPeriod.status === 'open' ? 'present' : 'absent'} size="sm">
                  {featuredPeriod.status === 'open' ? 'Abierto' : 'Cerrado'}
                </Badge>
                <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${featuredPeriod.status === 'closed' ? 100 : progress}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <p className="text-[13px] text-text-secondary">
              Aún no se han configurado periodos académicos para este año lectivo.
            </p>
          )}

          <p className="text-[11px] text-text-secondary">
            Gestiona el cierre y la reapertura desde Periodos.
          </p>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end gap-3 shrink-0">
          <Button type="button" variant="subtle" onClick={onGoToPeriods}>
            Ver periodos
          </Button>
          <button
            type="button"
            onClick={onOpenYearClose}
            className="text-[12px] font-medium text-text-body hover:text-primary transition-colors cursor-pointer"
          >
            Cierre anual →
          </button>
        </div>
      </Card>
    </div>
  );
};
