import { useState, useRef, type ChangeEvent } from 'react';
import { AxiosError } from 'axios';
import { getApiErrorMessage, triggerBlobDownload } from '@/shared/types/api.types';
import { importsService } from '../services/imports.service';
import type { ImportType, BulkImportResponse } from '../interfaces/imports.types';

export function useBulkImports() {
  const [importType, setImportType] = useState<ImportType>('students');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<BulkImportResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportTypeChange = (nextType: ImportType) => {
    setImportType(nextType);
    setSelectedFile(null);
    setResult(null);
    setErrorMsg(null);
  };

  const downloadTemplate = async () => {
    try {
      setIsDownloading(true);
      const blob = await importsService.downloadTemplate(importType);
      triggerBlobDownload(blob, `plantilla_${importType}.xlsx`);
    } catch {
      alert('Error descargando la plantilla del servidor.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.name.endsWith('.xlsx')) {
        alert('Solo se admiten archivos en formato Excel (.xlsx)');
        return;
      }
      setSelectedFile(file);
      setResult(null);
      setErrorMsg(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      setIsUploading(true);
      setErrorMsg(null);
      setResult(null);

      const res = await importsService.uploadFile(importType, selectedFile);
      setResult(res);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: unknown) {
      console.error('Error al subir archivo:', err);
      const backendError =
        err instanceof AxiosError
          ? (err.response?.data as BulkImportResponse | undefined)
          : undefined;
      if (backendError?.errors && Array.isArray(backendError.errors)) {
        setResult(backendError);
      } else {
        setErrorMsg(getApiErrorMessage(err, 'Error al procesar el archivo Excel.'));
      }
    } finally {
      setIsUploading(false);
    }
  };

  return {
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
  };
}
