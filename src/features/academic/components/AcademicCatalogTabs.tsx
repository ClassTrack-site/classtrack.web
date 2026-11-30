import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
import { Badge, Button, Card } from '@/shared/components/ui';
import type {
  AcademicGroup,
  AcademicPeriodItem,
  CalendarEventItem,
  ClassroomItem,
  SubjectItem,
} from '../interfaces/academic.types';
import type { AcademicTab } from '../hooks/useAcademicStructure';
import { AcademicGroupsTab } from './AcademicGroupsTab';
import { AcademicPeriodsSection } from './AcademicPeriodsSection';

interface AcademicCatalogTabsProps {
  tab: AcademicTab;
  groups: AcademicGroup[];
  subjects: SubjectItem[];
  classrooms: ClassroomItem[];
  periods: AcademicPeriodItem[];
  calendar: CalendarEventItem[];
  onSelectGroup: (groupId: string) => void;
  onGoToPeriods: () => void;
  onOpenYearClose: () => void;
  onEditSubject: (subject: SubjectItem) => void;
  onEditClassroom: (classroom: ClassroomItem) => void;
  onEditEvent: (event: CalendarEventItem) => void;
  onDeleteEvent: (event: CalendarEventItem) => void;
  onRefresh: () => Promise<void>;
  onFeedback: (msg: string) => void;
}

export const AcademicCatalogTabs: React.FC<AcademicCatalogTabsProps> = ({
  tab,
  groups,
  subjects,
  classrooms,
  periods,
  calendar,
  onSelectGroup,
  onGoToPeriods,
  onOpenYearClose,
  onEditSubject,
  onEditClassroom,
  onEditEvent,
  onDeleteEvent,
  onRefresh,
  onFeedback,
}) => {
  if (tab === 'groups') {
    return (
      <AcademicGroupsTab
        groups={groups}
        periods={periods}
        onSelectGroup={onSelectGroup}
        onGoToPeriods={onGoToPeriods}
        onOpenYearClose={onOpenYearClose}
      />
    );
  }

  if (tab === 'subjects') {
    return (
      <Card className="p-6 space-y-4">
        <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
          Materias ({subjects.length})
        </h2>
        {subjects.length === 0 ? (
          <div className="py-10 text-center text-[13px] text-text-secondary">
            No hay materias registradas.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {subjects.map((s) => (
              <div key={s.id} className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-text-primary truncate">{s.name}</p>
                  <p className="text-[12px] text-text-secondary truncate mt-0.5">
                    Código: {s.code}
                    {s.description ? ` · ${s.description}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={s.isActive ? 'present' : 'neutral'} size="sm">
                    {s.isActive ? 'Activa' : 'Inactiva'}
                  </Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={`Editar materia ${s.name}`}
                    onClick={() => onEditSubject(s)}
                  >
                    <Edit3 className="h-3.5 w-3.5 text-text-secondary" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    );
  }

  if (tab === 'classrooms') {
    return (
      <Card className="p-6 space-y-4">
        <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
          Aulas y espacios ({classrooms.length})
        </h2>
        {classrooms.length === 0 ? (
          <div className="py-10 text-center text-[13px] text-text-secondary">
            No hay aulas registradas.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {classrooms.map((c) => (
              <div key={c.id} className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-text-primary truncate">{c.name}</p>
                  <p className="text-[12px] text-text-secondary truncate mt-0.5">
                    Capacidad: {c.capacity} alumnos · Código: {c.code}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={c.isActive ? 'present' : 'neutral'} size="sm">
                    {c.isActive ? 'Disponible' : 'Inactiva'}
                  </Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={`Editar aula ${c.name}`}
                    onClick={() => onEditClassroom(c)}
                  >
                    <Edit3 className="h-3.5 w-3.5 text-text-secondary" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    );
  }

  if (tab === 'periods') {
    return (
      <AcademicPeriodsSection
        periods={periods}
        onRefresh={onRefresh}
        onFeedback={onFeedback}
      />
    );
  }

  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
        Calendario escolar ({calendar.length})
      </h2>
      {calendar.length === 0 ? (
        <div className="py-10 text-center text-[13px] text-text-secondary">
          No hay eventos especiales programados.
        </div>
      ) : (
        <div className="divide-y divide-border">
          {calendar.map((ev) => (
            <div key={ev.id} className="py-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-text-primary truncate">{ev.name}</p>
                <p className="text-[12px] text-text-secondary truncate mt-0.5">
                  {String(ev.startDate).slice(0, 10)} al {String(ev.endDate).slice(0, 10)} · Tipo:{' '}
                  {ev.type}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <Badge variant={ev.isNonTeachingDay ? 'warning' : 'neutral'} size="sm">
                  {ev.isNonTeachingDay ? 'No lectivo' : 'Lectivo'}
                </Badge>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Editar evento ${ev.name}`}
                  onClick={() => onEditEvent(ev)}
                >
                  <Edit3 className="h-3.5 w-3.5 text-text-secondary" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Eliminar evento ${ev.name}`}
                  onClick={() => onDeleteEvent(ev)}
                >
                  <Trash2 className="h-3.5 w-3.5 text-danger" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
