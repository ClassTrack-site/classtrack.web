import React from 'react';
import { Upload, Loader2, FileCheck } from 'lucide-react';
import { Button, Card, PageHeader } from '@/shared/components/ui';
import type { ImportType } from '../interfaces/imports.types';
import { useBulkImports } from '../hooks/useBulkImports';
import { ImportValidationPanel } from '../components/ImportValidationPanel';

const IMPORT_OPTIONS: Array<{ value: ImportType; label: string; button: string }> = [
  { value: 'subjects', label: 'Materias', button: 'Importar materias' },
  { value: 'classrooms', label: 'Aulas', button: 'Importar aulas' },
  { value: 'teachers', label: 'Docentes', button: 'Importar docentes' },
  { value: 'groups', label: 'Grupos', button: 'Importar grupos' },
  { value: 'students', label: 'Estudiantes', button: 'Importar estudiantes' },
  { value: 'schedules', label: 'Horarios', button: 'Importar horarios' },
  { value: 'periods', label: 'Periodos', button: 'Importar periodos' },
  { value: 'calendar', label: 'Calendario', button: 'Importar calendario' },
];

export const BulkImportsPage: React.FC = () => {
  const {
    importType,
    handleImportTypeChange,
    selectedFile,
    isDownloading,
    isUploading,
    result,
    errorMsg,
    fileInputRef,
    downloadTemplate,
    handleFileChange,
    handleUpload,
  } = useBulkImports();

  const activeCopy = IMPORT_OPTIONS.find((opt) => opt.value === importType) ?? IMPORT_OPTIONS[0];

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="IMPORTACIONES"
        title="Menos trabajo repetitivo."
        subtitle="Carga materias, aulas, docentes, grupos, estudiantes, horarios, periodos y calendario desde Excel."
      />

      <input
        type="file"
        aria-label="Seleccionar archivo Excel (.xlsx)"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        className="hidden"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <Card className="lg:col-span-7 p-6 space-y-6">
          <div>
            <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
              Carga masiva
            </h2>
            <p className="text-[12px] text-text-secondary mt-1">
              Elige qué información vas a importar.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Tipo de importación masiva"
            className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-surface-control p-1 rounded-[12px]"
          >
            {IMPORT_OPTIONS.map((opt) => {
              const active = opt.value === importType;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleImportTypeChange(opt.value)}
                  className={`h-8 px-3 rounded-[9px] text-[12px] font-medium transition-all cursor-pointer truncate ${
                    active
                      ? 'bg-surface text-text-primary font-semibold shadow-control-active'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-4">
              <span className="text-[12px] font-semibold text-primary tabular-nums mt-0.5">
                01
              </span>
              <div className="space-y-2.5 flex-1">
                <div>
                  <p className="text-[14px] font-semibold text-text-primary">
                    Prepara tu información
                  </p>
                  <p className="text-[12px] text-text-secondary mt-0.5">
                    Usa la plantilla oficial de {activeCopy.label.toLowerCase()} para mantener el
                    formato correcto.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="subtle"
                  size="sm"
                  onClick={() => void downloadTemplate()}
                  isLoading={isDownloading}
                >
                  Descargar plantilla ↓
                </Button>
              </div>
            </div>

            <div className="h-px bg-border my-2" />

            <div className="flex items-start gap-4 pt-1">
              <span className="text-[12px] font-semibold text-primary tabular-nums mt-0.5">
                02
              </span>
              <div className="space-y-3 flex-1">
                <p className="text-[14px] font-semibold text-text-primary">Selecciona el archivo</p>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="w-full rounded-[14px] border border-dashed border-primary-subtle-border bg-primary-tint/70 hover:bg-primary-tint p-6 flex items-center gap-4 text-left transition-colors cursor-pointer disabled:opacity-50"
                >
                  <div className="h-10 w-10 rounded-[10px] bg-surface flex items-center justify-center text-primary shrink-0">
                    {selectedFile ? (
                      <FileCheck className="h-5 w-5 text-success" aria-hidden="true" />
                    ) : (
                      <Upload className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-text-primary truncate">
                      {selectedFile ? selectedFile.name : 'Arrastra o selecciona un archivo Excel'}
                    </p>
                    <p className="text-[11px] text-text-secondary mt-0.5">
                      {selectedFile
                        ? `${(selectedFile.size / 1024).toFixed(1)} KB · Formato Excel (.xlsx)`
                        : 'Solo archivos con extensión .xlsx válidos según plantilla'}
                    </p>
                  </div>
                  <span className="text-[12px] font-medium text-primary shrink-0">
                    {selectedFile ? 'Cambiar archivo' : 'Elegir archivo'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <Button
              type="button"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={!selectedFile || isUploading}
              onClick={() => void handleUpload()}
              leftIcon={isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : undefined}
            >
              {isUploading ? 'Validando e importando...' : activeCopy.button}
            </Button>
            <p className="text-[11px] text-text-secondary">
              Solo se aplican cambios si todo el archivo es válido.
            </p>
          </div>
        </Card>

        <div className="lg:col-span-5">
          <ImportValidationPanel result={result} errorMsg={errorMsg} />
        </div>
      </div>
    </div>
  );
};
