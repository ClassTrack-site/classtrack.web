import React from 'react';
import { AlertCircle } from 'lucide-react';
import {
  BottomSheet,
  Button,
  Input,
  SegmentedControl,
  Select,
} from '@/shared/components/ui';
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
  const submitLabel =
    form.role === 'student'
      ? 'Crear estudiante'
      : form.role === 'teacher'
        ? 'Crear docente'
        : 'Crear administrador';

  return (
    <BottomSheet
      variant="drawer"
      isOpen={isOpen}
      onClose={onClose}
      title="Nuevo usuario"
      subtitle="Crea un perfil para tu comunidad educativa."
    >
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Perfil institucional (Figma 22 · Nuevo usuario — Estudiante) */}
        <div className="space-y-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
            PERFIL INSTITUCIONAL
          </p>
          <SegmentedControl
            options={[
              { value: 'student', label: 'Estudiante' },
              { value: 'teacher', label: 'Docente' },
              { value: 'school_admin', label: 'Administrador' },
            ]}
            value={form.role}
            onChange={(val) =>
              onChange((f) => ({
                ...f,
                role: val as TenantUserRole,
              }))
            }
          />
        </div>

        {/* Datos personales */}
        <div className="space-y-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
            DATOS PERSONALES
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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

          <Input
            label="Correo institucional *"
            type="email"
            required
            placeholder="nombre.apellido@colegio.edu.co"
            value={form.email}
            onChange={(e) => onChange((f) => ({ ...f, email: e.target.value }))}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Select
              label="Tipo de documento *"
              value={form.documentType || 'TI'}
              onChange={(e) =>
                onChange((f) => ({ ...f, documentType: e.target.value as DocumentType }))
              }
              options={[
                { value: 'TI', label: 'TI · Tarjeta de identidad' },
                { value: 'CC', label: 'CC · Cédula de ciudadanía' },
                { value: 'CE', label: 'CE · Cédula de extranjería' },
                { value: 'PA', label: 'PA · Pasaporte' },
              ]}
            />
            <Input
              label="Número de documento *"
              required
              minLength={3}
              value={form.documentNumber}
              onChange={(e) => onChange((f) => ({ ...f, documentNumber: e.target.value }))}
            />
          </div>

          <Input
            label="Teléfono"
            placeholder="300 123 4567"
            value={form.phone || ''}
            onChange={(e) => onChange((f) => ({ ...f, phone: e.target.value }))}
          />

          <Input
            label="Dirección"
            placeholder="Carrera 10 # 24–18"
            value={form.address || ''}
            onChange={(e) => onChange((f) => ({ ...f, address: e.target.value }))}
          />
        </div>

        {form.role === 'student' && (
          <div className="space-y-3.5 pt-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
              CONTACTO DEL ACUDIENTE
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Correo electrónico"
                type="email"
                placeholder="familia@ejemplo.com"
                value={form.guardianEmail || ''}
                onChange={(e) => onChange((f) => ({ ...f, guardianEmail: e.target.value }))}
              />
              <Input
                label="Teléfono"
                placeholder="300 987 6543"
                value={form.guardianPhone || ''}
                onChange={(e) => onChange((f) => ({ ...f, guardianPhone: e.target.value }))}
              />
            </div>
            <p className="text-[11px] text-text-secondary">
              El correo del acudiente puede compartirse entre hermanos.
            </p>
          </div>
        )}

        {error && (
          <div className="p-3 bg-danger-soft rounded-[10px] text-xs text-danger flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="pt-5 border-t border-border flex items-center gap-3">
          <Button type="button" variant="outline" size="lg" className="w-1/3" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="lg" className="flex-1" isLoading={isSaving}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
