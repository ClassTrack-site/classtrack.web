import React from 'react';
import { BottomSheet, Button, Input } from '@/shared/components/ui';
import { AlertCircle } from 'lucide-react';
import type { CreateSchoolPayload } from '../interfaces/schools.types';

interface CreateSchoolSheetProps {
  isOpen: boolean;
  onClose: () => void;
  form: CreateSchoolPayload;
  onChange: React.Dispatch<React.SetStateAction<CreateSchoolPayload>>;
  onSubmit: (e: React.FormEvent) => void;
  isSaving: boolean;
  error: string | null;
}

export const CreateSchoolSheet: React.FC<CreateSchoolSheetProps> = ({
  isOpen,
  onClose,
  form,
  onChange,
  onSubmit,
  isSaving,
  error,
}) => {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Provisionar Nuevo Colegio"
      subtitle="Crea el registro institucional y clona el esquema tenant_<slug> en PostgreSQL"
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Input
          label="Nombre del Colegio *"
          required
          placeholder="Ej: Colegio San José Campestre"
          value={form.name}
          onChange={(e) => onChange((f) => ({ ...f, name: e.target.value }))}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Código Institucional *"
            required
            placeholder="Ej: CSJ2026"
            value={form.code}
            onChange={(e) => onChange((f) => ({ ...f, code: e.target.value }))}
          />
          <Input
            label="Slug (solo minúsculas y guiones) *"
            required
            placeholder="Ej: san-jose"
            value={form.slug}
            onChange={(e) =>
              onChange((f) => ({
                ...f,
                slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
              }))
            }
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Zona Horaria"
            placeholder="America/Bogota"
            value={form.timezone || ''}
            onChange={(e) => onChange((f) => ({ ...f, timezone: e.target.value }))}
          />
          <Input
            label="Correo Institucional"
            type="email"
            placeholder="rectoria@colegio.edu.co"
            value={form.contactEmail || ''}
            onChange={(e) => onChange((f) => ({ ...f, contactEmail: e.target.value }))}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Teléfono"
            placeholder="+57 300 123 4567"
            value={form.phone || ''}
            onChange={(e) => onChange((f) => ({ ...f, phone: e.target.value }))}
          />
          <Input
            label="Dirección Física"
            placeholder="Km 5 Vía al Mar"
            value={form.address || ''}
            onChange={(e) => onChange((f) => ({ ...f, address: e.target.value }))}
          />
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="pt-2 flex gap-2">
          <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" className="flex-1" isLoading={isSaving}>
            Provisionar Colegio
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
