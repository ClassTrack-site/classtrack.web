import React from 'react';
import {
  Badge,
  Button,
  Card,
  Input,
  InsetGroup,
  InsetItem,
  Select,
} from '@/shared/components/ui';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Filter,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { MyAttendanceRecord } from '../interfaces/me.types';
import { useStudentAttendance } from '../hooks/useStudentAttendance';

const STATUS_BADGE: Record<
  MyAttendanceRecord['status'],
  { label: string; variant: 'present' | 'late' | 'absent' | 'excused' | 'not_registered' }
> = {
  present: { label: 'Presente', variant: 'present' },
  late: { label: 'Tardanza', variant: 'late' },
  absent: { label: 'Ausente', variant: 'absent' },
  excused: { label: 'Excusado', variant: 'excused' },
  unregistered: { label: 'Sin registro', variant: 'not_registered' },
};

export const StudentAttendancePage: React.FC = () => {
  const {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    subjectId,
    setSubjectId,
    setPage,
    subjects,
    summary,
    records,
    meta,
    isLoading,
    error,
    handleApplyFilters,
  } = useStudentAttendance();

  return (
    <div className="space-y-5 max-w-2xl md:max-w-4xl mx-auto pb-14">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Mi Asistencia</h1>
        <p className="text-xs text-slate-500 font-medium">
          Historial oficial consolidado (las excusas no penalizan el porcentaje ni las sesiones canceladas)
        </p>
      </div>

      {summary && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <Card className="p-3.5 text-center border-sky-200/60">
            <p className="text-2xl font-black text-primary">{summary.attendancePercentage.toFixed(1)}%</p>
            <p className="text-[11px] font-bold text-slate-600">Asistencia</p>
          </Card>
          <Card className="p-3.5 text-center">
            <p className="text-xl font-black text-success">{summary.presents}</p>
            <p className="text-[11px] font-semibold text-slate-500">Presentes</p>
          </Card>
          <Card className="p-3.5 text-center">
            <p className="text-xl font-black text-warning">{summary.lates}</p>
            <p className="text-[11px] font-semibold text-slate-500">Tardanzas</p>
          </Card>
          <Card className="p-3.5 text-center">
            <p className="text-xl font-black text-danger">{summary.absents}</p>
            <p className="text-[11px] font-semibold text-slate-500">Ausencias</p>
          </Card>
          <Card className="p-3.5 text-center">
            <p className="text-xl font-black text-info">{summary.excused}</p>
            <p className="text-[11px] font-semibold text-slate-500">Excusas</p>
          </Card>
        </div>
      )}

      <Card className="p-4">
        <form onSubmit={handleApplyFilters} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <Input
            label="Desde"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <Input
            label="Hasta"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <Select
            label="Materia"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              setPage(1);
            }}
            options={[
              { value: '', label: 'Todas las materias' },
              ...subjects.map((s) => ({ value: s.id, label: s.name })),
            ]}
          />
          <Button type="submit" variant="secondary" leftIcon={<Filter className="h-4 w-4" />}>
            Filtrar
          </Button>
        </form>
      </Card>

      {error && (
        <Card className="p-4 bg-rose-50 border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[220px] gap-2">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Consultando registros de asistencia...</p>
        </div>
      ) : records.length === 0 ? (
        <Card className="p-8 text-center space-y-2">
          <CheckCircle2 className="h-8 w-8 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-700">Sin registros en el rango seleccionado</p>
        </Card>
      ) : (
        <>
          <InsetGroup title={`Sesiones Registradas (${meta?.total ?? records.length})`}>
            {records.map((rec) => {
              const badgeCfg = STATUS_BADGE[rec.status] ?? STATUS_BADGE.unregistered;
              return (
                <InsetItem
                  key={rec.sessionId}
                  title={`${rec.subjectName} • ${String(rec.date).slice(0, 10)}`}
                  subtitle={`${rec.startTime.slice(0, 5)} - ${rec.endTime.slice(0, 5)} • ${rec.groupName}${rec.remarks ? ` • "${rec.remarks}"` : ''}`}
                  trailing={<Badge variant={badgeCfg.variant} size="sm">{badgeCfg.label}</Badge>}
                />
              );
            })}
          </InsetGroup>

          {meta && meta.totalPages > 1 && (
            <div className="flex items-center justify-between px-2">
              <Button
                size="sm"
                variant="outline"
                disabled={!meta.hasPrevPage}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                leftIcon={<ChevronLeft className="h-4 w-4" />}
              >
                Anterior
              </Button>
              <span className="text-xs font-semibold text-slate-500">
                Página {meta.page} de {meta.totalPages}
              </span>
              <Button
                size="sm"
                variant="outline"
                disabled={!meta.hasNextPage}
                onClick={() => setPage((p) => p + 1)}
                rightIcon={<ChevronRight className="h-4 w-4" />}
              >
                Siguiente
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
