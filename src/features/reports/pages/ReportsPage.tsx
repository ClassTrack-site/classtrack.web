import React from 'react';
import {
  Card,
  Button,
  Input,
  Select,
  SegmentedControl,
} from '@/shared/components/ui';
import { FileSpreadsheet, Download, Loader2, AlertCircle, UserCheck } from 'lucide-react';
import { useReportsExport } from '../hooks/useReportsExport';

export const ReportsPage: React.FC = () => {
  const {
    canExportIndividual,
    reportMode,
    setReportMode,
    groups,
    subjects,
    students,
    selectedGroupId,
    setSelectedGroupId,
    selectedStudentId,
    setSelectedStudentId,
    selectedSubjectId,
    setSelectedSubjectId,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    isLoadingCatalogs,
    isDownloading,
    error,
    setError,
    downloadGroupReport,
    downloadStudentReport,
  } = useReportsExport();

  return (
    <div className="space-y-5 max-w-2xl md:max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Reportes y Analítica</h1>
        <p className="text-xs text-slate-500 font-medium">
          Informes oficiales en Excel (.xlsx): consolidado por grupo y boletín individual histórico
        </p>
      </div>

      {canExportIndividual && (
        <SegmentedControl
          options={[
            { value: 'group', label: 'Consolidado por Grupo' },
            { value: 'student', label: 'Boletín Individual Estudiante' },
          ]}
          value={reportMode}
          onChange={(val) => {
            setReportMode(val as 'group' | 'student');
            setError(null);
          }}
        />
      )}

      <Card className="p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-100 text-success flex items-center justify-center shrink-0">
            {reportMode === 'group' ? (
              <FileSpreadsheet className="h-5 w-5" />
            ) : (
              <UserCheck className="h-5 w-5" />
            )}
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {reportMode === 'group'
                ? 'Consolidado General de Asistencia por Grupo (Excel)'
                : 'Boletín Individual Consolidado a través de Traslados (Excel)'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {reportMode === 'group'
                ? 'Genera hojas Resumen (porcentajes oficiales sin excusas penalizantes) y Detalle (auditoría fila por fila).'
                : 'Consolida toda la historia de sesiones del estudiante incluso si cambió de grupo durante el periodo (RN-ASI-06).'}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          {reportMode === 'group' ? (
            isLoadingCatalogs ? (
              <div className="flex items-center gap-2 text-xs text-slate-400 py-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Cargando grupos...
              </div>
            ) : (
              <Select
                label="Grupo Académico a Exportar:"
                value={selectedGroupId}
                onChange={(e) => setSelectedGroupId(e.target.value)}
                options={groups.map((g) => ({
                  value: g.id,
                  label: `${g.name} (${g.studentCount} estudiantes)`,
                }))}
              />
            )
          ) : (
            <Select
              label="Estudiante a Exportar:"
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              options={[
                { value: '', label: 'Seleccionar estudiante...' },
                ...students.map((st) => ({
                  value: st.id,
                  label: `${st.firstName} ${st.lastName} (${st.documentType} ${st.documentNumber})`,
                })),
              ]}
            />
          )}

          <Select
            label="Filtrar por Materia (Opcional):"
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            options={[
              { value: '', label: 'Todas las materias' },
              ...subjects.map((sub) => ({ value: sub.id, label: `${sub.name} (${sub.code})` })),
            ]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Fecha Inicial:"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <Input
              label="Fecha Final:"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Button
          variant="primary"
          size="md"
          className="w-full font-bold shadow-xs mt-2"
          onClick={() =>
            void (reportMode === 'group' ? downloadGroupReport() : downloadStudentReport())
          }
          disabled={
            isDownloading ||
            isLoadingCatalogs ||
            (reportMode === 'group' ? !selectedGroupId : !selectedStudentId)
          }
          leftIcon={isDownloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        >
          {isDownloading
            ? 'Generando archivo Excel...'
            : reportMode === 'group'
              ? 'Descargar Consolidado de Grupo (.xlsx)'
              : 'Descargar Boletín Individual (.xlsx)'}
        </Button>
      </Card>
    </div>
  );
};
