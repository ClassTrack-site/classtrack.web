import React from 'react';
import { Input, Select } from '@/shared/components/ui';
import type { AcademicGroup } from '@/features/academic';
import type { UserItem } from '@/features/users';

interface SessionsFilterBarProps {
  isSchoolAdmin: boolean;
  startDate: string;
  onStartDateChange: (v: string) => void;
  endDate: string;
  onEndDateChange: (v: string) => void;
  groupId: string;
  onGroupIdChange: (v: string) => void;
  statusFilter: string;
  onStatusFilterChange: (v: string) => void;
  teacherId: string;
  onTeacherIdChange: (v: string) => void;
  groups: AcademicGroup[];
  teachers: UserItem[];
  onClearFilters: () => void;
}

export const SessionsFilterBar: React.FC<SessionsFilterBarProps> = ({
  isSchoolAdmin,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  groupId,
  onGroupIdChange,
  statusFilter,
  onStatusFilterChange,
  teacherId,
  onTeacherIdChange,
  groups,
  teachers,
  onClearFilters,
}) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 flex-1">
        <Input
          compact
          aria-label="Fecha inicial"
          type="date"
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
          className="bg-surface border-border-control"
        />
        <Input
          compact
          aria-label="Fecha final"
          type="date"
          value={endDate}
          onChange={(e) => onEndDateChange(e.target.value)}
          className="bg-surface border-border-control"
        />
        <Select
          variant="filter"
          aria-label="Filtrar por grupo"
          value={groupId}
          onChange={(e) => onGroupIdChange(e.target.value)}
          options={[
            { value: '', label: 'Todos los grupos' },
            ...groups.map((g) => ({ value: g.id, label: g.name })),
          ]}
        />
        <Select
          variant="filter"
          aria-label="Filtrar por estado"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          options={[
            { value: '', label: 'Todos los estados' },
            { value: 'scheduled', label: 'Programada' },
            { value: 'completed', label: 'Completada' },
            { value: 'rescheduled', label: 'Reprogramada' },
            { value: 'cancelled', label: 'Cancelada' },
          ]}
        />
        {isSchoolAdmin && (
          <Select
            variant="filter"
            aria-label="Filtrar por docente"
            value={teacherId}
            onChange={(e) => onTeacherIdChange(e.target.value)}
            options={[
              { value: '', label: 'Todos los docentes' },
              ...teachers.map((t) => ({ value: t.id, label: `${t.firstName} ${t.lastName}` })),
            ]}
          />
        )}
      </div>

      <button
        type="button"
        onClick={onClearFilters}
        className="text-[12px] font-medium text-primary hover:underline px-2 py-2 shrink-0 self-end lg:self-center cursor-pointer"
      >
        Limpiar
      </button>
    </div>
  );
};
