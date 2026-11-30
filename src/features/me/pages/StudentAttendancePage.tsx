import React from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Input,
  PageHeader,
  PaginationBar,
  Select,
  StatCard,
} from '@/shared/components/ui';
import type { MyAttendanceRecord } from '../interfaces/me.types';
import { useStudentAttendance } from '../hooks/useStudentAttendance';

const STATUS_BADGE: Record<
  MyAttendanceRecord['status'],
  { label: string; variant: 'present' | 'late' | 'absent' | 'excused' | 'not_registered' }
> = {
  present: { label: 'Presente', variant: 'present' },
  late: { label: 'Tarde', variant: 'late' },
  absent: { label: 'Ausente', variant: 'absent' },
  excused: { label: 'Excusa', variant: 'excused' },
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
    <div className="space-y-6">
      <PageHeader
        eyebrow="MI ASISTENCIA"
        title="Cada día cuenta."
        subtitle="Consulta tu asistencia y sigue tu recorrido académico."
      />

      {/* 5 tarjetas métricas (Figma 18 · Estudiante — Mi asistencia) */}
      {summary && (
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3.5">
          <StatCard
            highlighted
            label="Tu asistencia"
            value={`${summary.attendancePercentage.toFixed(0)} %`}
            caption="Porcentaje oficial"
            className="col-span-2"
          />
          <StatCard label="Presentes" value={summary.presents} />
          <StatCard label="Tarde" value={summary.lates} valueTone="warning" />
          <StatCard label="Ausencias" value={summary.absents} valueTone="danger" />
          <StatCard label="Excusa" value={summary.excused} valueTone="primary" />
        </div>
      )}

      {/* Filtros en línea */}
      <form
        onSubmit={handleApplyFilters}
        className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
      >
        <Input
          compact
          label="Desde"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="bg-surface border-border-control"
        />
        <Input
          compact
          label="Hasta"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="bg-surface border-border-control"
        />
        <Select
          variant="filter"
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
        <Button type="submit" variant="subtle" size="md" className="h-[42px] w-full">
          Aplicar filtros
        </Button>
      </form>

      {error && (
        <Card className="p-4 bg-danger-soft text-danger text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {/* Tabla historial de asistencia */}
      {isLoading ? (
        <Card className="p-12 flex flex-col items-center justify-center gap-3">
          <Loader2 className="h-7 w-7 text-primary animate-spin" />
          <p className="text-xs text-text-secondary">Consultando registros de asistencia...</p>
        </Card>
      ) : records.length === 0 ? (
        <Card className="p-10 text-center space-y-2">
          <CheckCircle2 className="h-8 w-8 text-text-muted mx-auto" />
          <p className="text-[14px] font-medium text-text-primary">
            Sin registros en el rango seleccionado
          </p>
        </Card>
      ) : (
        <Card className="p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
              Tu historial de asistencia
            </h2>
            <p className="text-[12px] text-text-secondary mt-1">
              Las excusas no penalizan tu porcentaje de asistencia.
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[540px]">
              <div className="bg-surface-subtle rounded-[8px] px-3.5 py-2.5 grid grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
                <span className="col-span-3">FECHA Y HORA</span>
                <span className="col-span-4">MATERIA</span>
                <span className="col-span-2">ESTADO</span>
                <span className="col-span-3">OBSERVACIONES</span>
              </div>

              <div className="divide-y divide-border-subtle mt-1">
                {records.map((rec) => {
                  const badgeCfg = STATUS_BADGE[rec.status] ?? STATUS_BADGE.unregistered;
                  return (
                    <div
                      key={rec.sessionId}
                      className="px-3.5 py-3.5 grid grid-cols-12 items-center gap-2 text-[13px]"
                    >
                      <span className="col-span-3 text-[12px] text-text-body tabular-nums">
                        {String(rec.date).slice(0, 10)} · {rec.startTime.slice(0, 5)}
                      </span>
                      <span className="col-span-4 font-medium text-text-primary truncate">
                        {rec.subjectName}
                      </span>
                      <div className="col-span-2">
                        <Badge variant={badgeCfg.variant} size="sm">
                          {badgeCfg.label}
                        </Badge>
                      </div>
                      <span className="col-span-3 text-[12px] text-text-secondary truncate">
                        {rec.remarks || '—'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <PaginationBar
            page={meta?.page ?? 1}
            totalPages={meta?.totalPages ?? 1}
            total={meta?.total ?? records.length}
            pageSize={meta?.limit ?? records.length}
            itemLabel="registros"
            onPageChange={(p) => setPage(p)}
          />
        </Card>
      )}
    </div>
  );
};
