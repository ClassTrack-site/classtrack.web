import React, { useMemo, useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import {
  Button,
  Card,
  PageHeader,
  SegmentedControl,
  Select,
} from '@/shared/components/ui';
import { AcademicCatalogTabs } from '../components/AcademicCatalogTabs';
import { AcademicModalsHost } from '../components/AcademicModalsHost';
import { useAcademicStructure, type AcademicTab } from '../hooks/useAcademicStructure';

const ADD_LABELS: Record<AcademicTab, string> = {
  groups: 'Crear grupo',
  subjects: 'Nueva materia',
  classrooms: 'Nueva aula',
  periods: 'Nuevo periodo',
  calendar: 'Nuevo evento',
};

export const AcademicStructurePage: React.FC = () => {
  const academic = useAcademicStructure();
  const {
    tab,
    setTab,
    groups,
    subjects,
    classrooms,
    periods,
    calendar,
    isLoading,
    error,
    toastMsg,
    setSelectedGroupId,
    setIsYearCloseOpen,
    loadAcademicData,
    handleOpenAddButton,
    handleDeleteCalendarEvent,
    openEditSubject,
    openEditClassroom,
    openEditEvent,
  } = academic;

  const [yearFilter, setYearFilter] = useState<string>('all');

  const availableYears = useMemo(() => {
    const years = new Set<number>([new Date().getFullYear()]);
    groups.forEach((g) => years.add(g.schoolYear));
    periods.forEach((p) => years.add(p.schoolYear));
    return Array.from(years).sort((a, b) => b - a);
  }, [groups, periods]);

  const filteredGroups = useMemo(
    () =>
      yearFilter === 'all'
        ? groups
        : groups.filter((g) => String(g.schoolYear) === yearFilter),
    [groups, yearFilter],
  );

  const filteredPeriods = useMemo(
    () =>
      yearFilter === 'all'
        ? periods
        : periods.filter((p) => String(p.schoolYear) === yearFilter),
    [periods, yearFilter],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="ACADÉMICO"
        title="La base de tu colegio."
        subtitle="Organiza grupos, materias, aulas y el calendario académico."
        action={
          <Button variant="primary" onClick={handleOpenAddButton}>
            {ADD_LABELS[tab]}
          </Button>
        }
      />

      {toastMsg && (
        <Card className="p-3.5 bg-success-soft border-success/20 text-success text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span className="font-medium">{toastMsg}</span>
        </Card>
      )}

      {/* Segmented tabs + selector de año lectivo (Figma 08) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="w-full lg:max-w-[600px] overflow-x-auto">
          <SegmentedControl
            options={[
              { value: 'groups', label: 'Grupos' },
              { value: 'subjects', label: 'Materias' },
              { value: 'classrooms', label: 'Aulas' },
              { value: 'periods', label: 'Periodos' },
              { value: 'calendar', label: 'Calendario' },
            ]}
            value={tab}
            onChange={(val) => setTab(val as AcademicTab)}
          />
        </div>

        {(tab === 'groups' || tab === 'periods') && (
          <div className="w-full sm:w-[210px] shrink-0">
            <Select
              variant="filter"
              aria-label="Filtrar por año lectivo"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              options={[
                { value: 'all', label: 'Todos los años lectivos' },
                ...availableYears.map((y) => ({ value: String(y), label: `Año lectivo: ${y}` })),
              ]}
            />
          </div>
        )}
      </div>

      {isLoading ? (
        <Card className="p-12 flex flex-col items-center justify-center gap-3">
          <Loader2 className="h-7 w-7 text-primary animate-spin" />
          <p className="text-xs text-text-secondary">Cargando catálogo académico...</p>
        </Card>
      ) : error ? (
        <Card className="p-8 text-center space-y-3">
          <p className="text-sm text-danger font-medium">{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void loadAcademicData()}>
            Reintentar
          </Button>
        </Card>
      ) : (
        <AcademicCatalogTabs
          tab={tab}
          groups={filteredGroups}
          subjects={subjects}
          classrooms={classrooms}
          periods={filteredPeriods}
          calendar={calendar}
          onSelectGroup={setSelectedGroupId}
          onGoToPeriods={() => setTab('periods')}
          onOpenYearClose={() => setIsYearCloseOpen(true)}
          onEditSubject={openEditSubject}
          onEditClassroom={openEditClassroom}
          onEditEvent={openEditEvent}
          onDeleteEvent={(ev) => void handleDeleteCalendarEvent(ev)}
          onRefresh={loadAcademicData}
          onFeedback={academic.showToast}
        />
      )}

      <AcademicModalsHost academic={academic} />
    </div>
  );
};
