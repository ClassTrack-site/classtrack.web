import React from 'react';
import { BottomSheet, Button, Input, Select } from '@/shared/components/ui';
import { AlertCircle } from 'lucide-react';
import type {
  AcademicGroup,
  ClassroomItem,
  TeacherAssignmentItem,
} from '@/features/academic';
import type { ScheduleCreateForm } from '../hooks/useSchedulesMatrix';

interface CreateScheduleSheetProps {
  isOpen: boolean;
  onClose: () => void;
  groups: AcademicGroup[];
  classrooms: ClassroomItem[];
  selectedGroupId: string;
  onGroupChange: (groupId: string) => void;
  groupAssignments: TeacherAssignmentItem[];
  isLoadingAssignments: boolean;
  form: ScheduleCreateForm;
  onChange: React.Dispatch<React.SetStateAction<ScheduleCreateForm>>;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  error: string | null;
}

export const CreateScheduleSheet: React.FC<CreateScheduleSheetProps> = ({
  isOpen,
  onClose,
  groups,
  classrooms,
  selectedGroupId,
  onGroupChange,
  groupAssignments,
  isLoadingAssignments,
  form,
  onChange,
  onSubmit,
  isSubmitting,
  error,
}) => {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Asignar Franja Horaria"
      subtitle="Valida choques de docente, grupo, aula y capacidad física (RF-30)"
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Select
          label="1. Grupo Académico *"
          required
          value={selectedGroupId}
          onChange={(e) => onGroupChange(e.target.value)}
          options={[
            { value: '', label: 'Seleccionar grupo...' },
            ...groups.map((g) => ({
              value: g.id,
              label: `${g.name} (${g.studentCount} alumnos)`,
            })),
          ]}
        />
        <Select
          label="2. Asignación (Materia - Docente) *"
          required
          disabled={!selectedGroupId || isLoadingAssignments}
          value={form.teacherAssignmentId}
          onChange={(e) => onChange((f) => ({ ...f, teacherAssignmentId: e.target.value }))}
          options={[
            {
              value: '',
              label: isLoadingAssignments
                ? 'Cargando asignaciones...'
                : groupAssignments.length === 0
                  ? 'Sin asignaciones docentes en este grupo'
                  : 'Seleccionar materia y docente...',
            },
            ...groupAssignments.map((a) => ({
              value: a.id,
              label: `${a.subjectName} — Prof. ${a.teacherFirstName} ${a.teacherLastName}`,
            })),
          ]}
        />
        <Select
          label="3. Aula Física *"
          required
          value={form.classroomId}
          onChange={(e) => onChange((f) => ({ ...f, classroomId: e.target.value }))}
          options={[
            { value: '', label: 'Seleccionar aula...' },
            ...classrooms.map((c) => ({
              value: c.id,
              label: `${c.name} (${c.code}) • Aforo: ${c.capacity}`,
            })),
          ]}
        />
        <Select
          label="Día de la Semana *"
          value={String(form.dayOfWeek)}
          onChange={(e) => onChange((f) => ({ ...f, dayOfWeek: Number(e.target.value) }))}
          options={[
            { value: '1', label: 'Lunes' },
            { value: '2', label: 'Martes' },
            { value: '3', label: 'Miércoles' },
            { value: '4', label: 'Jueves' },
            { value: '5', label: 'Viernes' },
            { value: '6', label: 'Sábado' },
            { value: '7', label: 'Domingo' },
          ]}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Hora Inicio *"
            type="time"
            required
            value={form.startTime}
            onChange={(e) => onChange((f) => ({ ...f, startTime: e.target.value }))}
          />
          <Input
            label="Hora Fin *"
            type="time"
            required
            value={form.endTime}
            onChange={(e) => onChange((f) => ({ ...f, endTime: e.target.value }))}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Vigente Desde *"
            type="date"
            required
            value={form.validFrom}
            onChange={(e) => onChange((f) => ({ ...f, validFrom: e.target.value }))}
          />
          <Input
            label="Vigente Hasta (Opcional)"
            type="date"
            value={form.validTo}
            onChange={(e) => onChange((f) => ({ ...f, validTo: e.target.value }))}
          />
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" className="flex-1" isLoading={isSubmitting}>
            Guardar Horario
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
