import React from 'react';
import { Badge, Button, InsetGroup, InsetItem } from '@/shared/components/ui';
import { BookOpen, School, Building, Calendar, Edit3, Trash2 } from 'lucide-react';
import type {
  AcademicGroup,
  AcademicPeriodItem,
  CalendarEventItem,
  ClassroomItem,
  SubjectItem,
} from '../interfaces/academic.types';
import type { AcademicTab } from '../hooks/useAcademicStructure';
import { AcademicPeriodsSection } from './AcademicPeriodsSection';

interface AcademicCatalogTabsProps {
  tab: AcademicTab;
  groups: AcademicGroup[];
  subjects: SubjectItem[];
  classrooms: ClassroomItem[];
  periods: AcademicPeriodItem[];
  calendar: CalendarEventItem[];
  onSelectGroup: (groupId: string) => void;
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
  onEditSubject,
  onEditClassroom,
  onEditEvent,
  onDeleteEvent,
  onRefresh,
  onFeedback,
}) => {
  if (tab === 'groups') {
    return (
      <InsetGroup
        title="Grupos Académicos Registrados"
        footer="Toca un grupo para gestionar su director, asignaciones docentes, matrículas y traslados."
      >
        {groups.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">
            No hay grupos creados todavía.
          </div>
        ) : (
          groups.map((g) => (
            <InsetItem
              key={g.id}
              clickable
              onClick={() => onSelectGroup(g.id)}
              title={`${g.name} (${g.grade})`}
              subtitle={`Director: ${g.directorFirstName ? `${g.directorFirstName} ${g.directorLastName}` : 'Sin asignar'} • ${g.studentCount} Estudiantes matriculados`}
              icon={<School className="h-4 w-4" />}
              trailing={<Badge variant="present">Año {g.schoolYear}</Badge>}
            />
          ))
        )}
      </InsetGroup>
    );
  }

  if (tab === 'subjects') {
    return (
      <InsetGroup title="Catálogo de Asignaturas">
        {subjects.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">No hay materias registradas.</div>
        ) : (
          subjects.map((s) => (
            <InsetItem
              key={s.id}
              title={s.name}
              subtitle={`Código: ${s.code}${s.description ? ` • ${s.description}` : ''}`}
              icon={<BookOpen className="h-4 w-4" />}
              trailing={
                <div className="flex items-center gap-2">
                  <Badge variant={s.isActive ? 'present' : 'neutral'} size="sm">
                    {s.isActive ? 'Activa' : 'Inactiva'}
                  </Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={`Editar materia ${s.name}`}
                    onClick={() => onEditSubject(s)}
                  >
                    <Edit3 className="h-3.5 w-3.5 text-slate-500" />
                  </Button>
                </div>
              }
            />
          ))
        )}
      </InsetGroup>
    );
  }

  if (tab === 'classrooms') {
    return (
      <InsetGroup title="Espacios Físicos y Aulas">
        {classrooms.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">No hay aulas registradas.</div>
        ) : (
          classrooms.map((c) => (
            <InsetItem
              key={c.id}
              title={c.name}
              subtitle={`Capacidad: ${c.capacity} alumnos • Código: ${c.code}`}
              icon={<Building className="h-4 w-4" />}
              trailing={
                <div className="flex items-center gap-2">
                  <Badge variant={c.isActive ? 'present' : 'neutral'} size="sm">
                    {c.isActive ? 'Disponible' : 'Inactiva'}
                  </Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={`Editar aula ${c.name}`}
                    onClick={() => onEditClassroom(c)}
                  >
                    <Edit3 className="h-3.5 w-3.5 text-slate-500" />
                  </Button>
                </div>
              }
            />
          ))
        )}
      </InsetGroup>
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
    <InsetGroup title="Eventos del Calendario Escolar">
      {calendar.length === 0 ? (
        <div className="p-6 text-center text-xs text-slate-500">
          No hay eventos especiales programados.
        </div>
      ) : (
        calendar.map((ev) => (
          <InsetItem
            key={ev.id}
            title={ev.name}
            subtitle={`${String(ev.startDate).slice(0, 10)} al ${String(ev.endDate).slice(0, 10)} • Tipo: ${ev.type}`}
            icon={<Calendar className="h-4 w-4" />}
            trailing={
              <div className="flex items-center gap-1.5">
                <Badge variant={ev.isNonTeachingDay ? 'warning' : 'neutral'} size="sm">
                  {ev.isNonTeachingDay ? 'No lectivo' : 'Lectivo'}
                </Badge>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Editar evento ${ev.name}`}
                  onClick={() => onEditEvent(ev)}
                >
                  <Edit3 className="h-3.5 w-3.5 text-slate-500" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Eliminar evento ${ev.name}`}
                  onClick={() => onDeleteEvent(ev)}
                >
                  <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                </Button>
              </div>
            }
          />
        ))
      )}
    </InsetGroup>
  );
};
