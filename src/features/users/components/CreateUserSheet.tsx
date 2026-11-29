import React from 'react';
import { BottomSheet, Button, Input, Select } from '@/shared/components/ui';
import { AlertCircle } from 'lucide-react';
import type {
  CreateUserPayload,
  DocumentType,
  TenantUserRole,
} from '../interfaces/users.types';

interface CreateUserSheetProps {
  isOpen: boolean;
  onClose: () => void;
  form: CreateUserPayload;
  onChange: React.Dispatch<React.SetStateAction<CreateUserPayload>>;
  onSubmit: (e: React.FormEvent) => void;
  isSaving: boolean;
  error: string | null;
}

export const CreateUserSheet: React.FC<CreateUserSheetProps> = ({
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
      title="Registrar Usuario Institucional"
      subtitle="Genera identidad global y enlace de activación de 48h (la dirección de grupo se asigna en Grupos)"
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Select
          label="Rol Institucional *"
          value={form.role}
          onChange={(e) =>
            onChange((f) => ({
              ...f,
              role: e.target.value as TenantUserRole,
            }))
          }
          options={[
            { value: 'teacher', label: 'Docente (teacher)' },
            { value: 'student', label: 'Estudiante (student)' },
            { value: 'school_admin', label: 'Administrador del Colegio (school_admin)' },
          ]}
        />
        <Input
          label="Correo Electrónico *"
          type="email"
          required
          placeholder="nombre.apellido@colegio.edu.co"
          value={form.email}
          onChange={(e) => onChange((f) => ({ ...f, email: e.target.value }))}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Nombres *"
            required
            minLength={2}
            value={form.firstName}
            onChange={(e) => onChange((f) => ({ ...f, firstName: e.target.value }))}
          />
          <Input
            label="Apellidos *"
            required
            minLength={2}
            value={form.lastName}
            onChange={(e) => onChange((f) => ({ ...f, lastName: e.target.value }))}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Select
            label="Tipo de Documento *"
            value={form.documentType || 'CC'}
            onChange={(e) =>
              onChange((f) => ({ ...f, documentType: e.target.value as DocumentType }))
            }
            options={[
              { value: 'CC', label: 'CC - Cédula de Ciudadanía' },
              { value: 'TI', label: 'TI - Tarjeta de Identidad' },
              { value: 'CE', label: 'CE - Cédula de Extranjería' },
              { value: 'PA', label: 'PA - Pasaporte' },
            ]}
          />
          <Input
            label="Número de Documento *"
            required
            minLength={3}
            value={form.documentNumber}
            onChange={(e) => onChange((f) => ({ ...f, documentNumber: e.target.value }))}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Teléfono"
            value={form.phone || ''}
            onChange={(e) => onChange((f) => ({ ...f, phone: e.target.value }))}
          />
          <Input
            label="Dirección"
            value={form.address || ''}
            onChange={(e) => onChange((f) => ({ ...f, address: e.target.value }))}
          />
        </div>

        {form.role === 'student' && (
          <div className="p-3 bg-sky-50/60 border border-sky-100 rounded-2xl space-y-2.5">
            <p className="text-[11px] font-bold text-primary-text-on-soft uppercase tracking-wider">
              Contacto del Acudiente (Permite correo compartido entre hermanos)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Input
                label="Correo Acudiente"
                type="email"
                placeholder="acudiente@familia.com"
                value={form.guardianEmail || ''}
                onChange={(e) => onChange((f) => ({ ...f, guardianEmail: e.target.value }))}
              />
              <Input
                label="Teléfono Acudiente"
                placeholder="+57 300 000 0000"
                value={form.guardianPhone || ''}
                onChange={(e) => onChange((f) => ({ ...f, guardianPhone: e.target.value }))}
              />
            </div>
          </div>
        )}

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
          <Button type="submit" variant="primary" className="flex-1" isLoading={isSaving}>
            Crear Usuario
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
