import React from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import {
  Button,
  Card,
  Input,
  PageHeader,
  SegmentedControl,
  Select,
} from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { useReportsExport } from '../hooks/useReportsExport';
import { ReportPreviewCard } from '../components/ReportPreviewCard';

export const ReportsPage: React.FC = () => {
  const { activeProfile } = useAuth();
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

  const selectedGroup = groups.find((g) => g.id === selectedGroupId);
  const selectedStudent = students.find((s) => s.id === selectedStudentId);
  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);

  const previewTitle =
    reportMode === 'group'
      ? `Grupo ${selectedGroup?.name || '—'}`
      : selectedStudent
        ? `${selectedStudent.firstName} ${selectedStudent.lastName}`
        : 'Estudiante seleccionado';
  const previewSubtitle = selectedSubject ? selectedSubject.name : 'Todas las materias';

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="REPORTES"
        title="Información que acompaña."
        subtitle="Exporta la asistencia de un grupo o el recorrido de un estudiante."
      />

      {/* Split Figma 12 · Reportes de asistencia */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <Card className="lg:col-span-7 p-6 space-y-5">
          <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
            Configura tu reporte
          </h2>

          {canExportIndividual && (
            <SegmentedControl
              options={[
                { value: 'group', label: 'Consolidado de grupo' },
                { value: 'student', label: 'Boletín individual' },
              ]}
              value={reportMode}
              onChange={(val) => {
                setReportMode(val as 'group' | 'student');
                setError(null);
              }}
            />
          )}

          <div className="space-y-4">
            {reportMode === 'group' ? (
              isLoadingCatalogs ? (
                <div className="flex items-center gap-2 text-xs text-text-secondary py-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Cargando grupos...
                </div>
              ) : (
                <Select
                  label="Grupo"
                  value={selectedGroupId}
                  onChange={(e) => setSelectedGroupId(e.target.value)}
                  options={groups.map((g) => ({
                    value: g.id,
                    label: `${g.name} · ${g.studentCount} estudiantes`,
                  }))}
                />
              )
            ) : (
              <Select
                label="Estudiante"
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
              label="Materia"
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              options={[
                { value: '', label: 'Todas las materias' },
                ...subjects.map((sub) => ({ value: sub.id, label: `${sub.name} (${sub.code})` })),
              ]}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
            </div>
          </div>

          <div className="bg-surface-subtle rounded-[12px] p-4 space-y-1">
            <p className="text-[12px] font-semibold text-text-primary">
              {reportMode === 'group'
                ? 'Una visión completa de la asistencia.'
                : 'Historial consolidado entre grupos.'}
            </p>
            <p className="text-[11px] text-text-secondary">
              {reportMode === 'group'
                ? 'Incluye presentes, tardes, ausencias y excusas sin penalización.'
                : 'Reúne la trazabilidad completa del estudiante aunque haya cambiado de grupo.'}
            </p>
          </div>

          {error && (
            <div className="p-3 bg-danger-soft rounded-[10px] text-xs text-danger flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-2.5">
            <Button
              type="button"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() =>
                void (reportMode === 'group' ? downloadGroupReport() : downloadStudentReport())
              }
              disabled={
                isDownloading ||
                isLoadingCatalogs ||
                (reportMode === 'group' ? !selectedGroupId : !selectedStudentId)
              }
              leftIcon={isDownloading ? <Loader2 className="h-4 w-4 animate-spin" /> : undefined}
            >
              {isDownloading ? 'Generando archivo Excel...' : 'Descargar reporte Excel ↓'}
            </Button>
            <p className="text-[11px] text-text-secondary">
              Formato .xlsx · Listo para compartir y archivar.
            </p>
          </div>
        </Card>

        <div className="lg:col-span-5">
          <ReportPreviewCard
            reportMode={reportMode}
            schoolName={activeProfile?.schoolName}
            targetTitle={previewTitle}
            targetSubtitle={previewSubtitle}
          />
        </div>
      </div>
    </div>
  );
};
