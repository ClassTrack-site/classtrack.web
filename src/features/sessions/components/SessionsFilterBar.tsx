import React from 'react';
import { Button, Card, Input, Select } from '@/shared/components/ui';
import { RefreshCw } from 'lucide-react';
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
  onRefresh: () => void;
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
  onRefresh,
}) => {
  return (
    <Card className="p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 items-end">
        <Input
          label="Desde"
          type="date"
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
        />
        <Input
          label="Hasta"
          type="date"
          value={endDate}
          onChange={(e) => onEndDateChange(e.target.value)}
        />
        <Select
          label="Grupo"
          value={groupId}
          onChange={(e) => onGroupIdChange(e.target.value)}
          options={[
            { value: '', label: 'Todos los grupos' },
            ...groups.map((g) => ({ value: g.id, label: g.name })),
          ]}
        />
        <Select
          label="Estado"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          options={[
            { value: '', label: 'Todos los estados' },
            { value: 'scheduled', label: 'Programadas' },
            { value: 'completed', label: 'Completadas' },
            { value: 'cancelled', label: 'Canceladas' },
            { value: 'rescheduled', label: 'Reprogramadas' },
          ]}
        />
        {isSchoolAdmin ? (
          <Select
            label="Docente"
            value={teacherId}
            onChange={(e) => onTeacherIdChange(e.target.value)}
            options={[
              { value: '', label: 'Todos los docentes' },
              ...teachers.map((t) => ({ value: t.id, label: `${t.firstName} ${t.lastName}` })),
            ]}
          />
        ) : (
          <Button
            variant="secondary"
            onClick={onRefresh}
            leftIcon={<RefreshCw className="h-4 w-4" />}
          >
            Actualizar
          </Button>
        )}
      </div>
    </Card>
  );
};
