import React from 'react';
import { Card, Button, SegmentedControl } from '@/shared/components/ui';
import {
  Upload,
  Download,
  FileSpreadsheet,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  FileCheck,
} from 'lucide-react';
import type { ImportType } from '../interfaces/imports.types';
import { useBulkImports } from '../hooks/useBulkImports';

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

  return (
    <div className="space-y-5 max-w-2xl md:max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Cargas Masivas</h1>
        <p className="text-xs text-slate-500 font-medium">
          Importación atómica por lotes en formato Excel (.xlsx)
        </p>
      </div>

      <SegmentedControl
        options={[
          { value: 'students', label: 'Estudiantes' },
          { value: 'teachers', label: 'Docentes' },
          { value: 'schedules', label: 'Horarios' },
        ]}
        value={importType}
        onChange={(val) => handleImportTypeChange(val as ImportType)}
      />

      {/* Descarga de Plantilla Oficial */}
      <Card className="p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-100 text-success flex items-center justify-center shrink-0">
            <FileSpreadsheet className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">
              Plantilla Oficial de{' '}
              {importType === 'students'
                ? 'Estudiantes'
                : importType === 'teachers'
                  ? 'Docentes'
                  : 'Horarios'}
            </p>
            <p className="text-xs text-slate-500">
              Incluye columnas obligatorias y fila de ejemplo para validación
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => void downloadTemplate()}
          disabled={isDownloading}
          leftIcon={
            isDownloading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )
          }
        >
          {isDownloading ? 'Descargando...' : 'Descargar'}
        </Button>
      </Card>

      {/* Input de archivo oculto */}
      <input
        type="file"
        aria-label="Seleccionar archivo Excel (.xlsx)"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        className="hidden"
      />

      {/* Dropzone de Carga */}
      <div className="border-2 border-dashed border-sky-300 bg-sky-50/40 rounded-3xl p-8 text-center space-y-3">
        <div className="h-12 w-12 rounded-2xl bg-white shadow-xs text-primary mx-auto flex items-center justify-center">
          {selectedFile ? (
            <FileCheck className="h-6 w-6 text-emerald-600" />
          ) : (
            <Upload className="h-6 w-6" />
          )}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">
            {selectedFile ? selectedFile.name : 'Arrastra tu archivo Excel aquí o selecciónalo'}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {selectedFile
              ? `Tamaño: ${(selectedFile.size / 1024).toFixed(1)} KB`
              : 'Soporta únicamente archivos con extensión .xlsx estructurados según la plantilla'}
          </p>
        </div>

        <div className="flex justify-center gap-2 pt-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            {selectedFile ? 'Cambiar Archivo' : 'Seleccionar Archivo'}
          </Button>

          {selectedFile && (
            <Button
              variant="primary"
              size="md"
              onClick={() => void handleUpload()}
              disabled={isUploading}
              leftIcon={
                isUploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )
              }
            >
              {isUploading ? 'Procesando en Servidor...' : 'Iniciar Importación'}
            </Button>
          )}
        </div>
      </div>

      {/* Resultado Exitoso */}
      {result && result.success && (
        <Card className="p-4 bg-emerald-50 border-emerald-200 text-emerald-900 space-y-1">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <h4 className="text-sm font-bold">¡Carga masiva completada con éxito!</h4>
          </div>
          <p className="text-xs text-emerald-700 pl-7">
            {result.message ||
              `Se procesaron exitosamente ${result.importedCount} de ${result.totalRows} registros.`}
          </p>
        </Card>
      )}

      {/* Resultado con Errores de Validación */}
      {((result && !result.success) || errorMsg) && (
        <Card className="p-5 bg-rose-50 border-rose-200 text-rose-900 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0" />
            <h4 className="text-sm font-bold">Transacción Cancelada (Regla Todo o Nada)</h4>
          </div>
          <p className="text-xs text-rose-700">
            {errorMsg ||
              result?.message ||
              'Se detectaron inconsistencias en el archivo. No se guardó ningún registro en la base de datos.'}
          </p>

          {result?.errors && result.errors.length > 0 && (
            <div className="mt-3 bg-white/80 rounded-xl p-3 border border-rose-200 text-xs max-h-48 overflow-y-auto space-y-1.5">
              <span className="font-bold text-rose-900 block mb-1">
                Detalle de errores encontrados:
              </span>
              {result.errors.map((err, i) => (
                <div key={`${err.row}-${i}`} className="flex items-start gap-2 text-rose-800">
                  <span className="font-semibold text-rose-600 shrink-0">Fila {err.row}:</span>
                  <span>{err.message}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
