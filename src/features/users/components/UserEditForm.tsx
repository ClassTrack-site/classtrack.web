import React from 'react';
import { Button, Input, Select } from '@/shared/components/ui';
import type {
  DocumentType,
  UpdateUserPayload,
  UserItem,
} from '../interfaces/users.types';

interface UserEditFormProps {
  user: UserItem;
  editForm: UpdateUserPayload;
  onChange: React.Dispatch<React.SetStateAction<UpdateUserPayload>>;
  onSubmit: (e: React.FormEvent) => void;
  isMutating: boolean;
}

export const UserEditForm: React.FC<UserEditFormProps> = ({
  user,
  editForm,
  onChange,
  onSubmit,
  isMutating,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Input
        label="Correo Electrónico *"
        type="email"
        required
        value={editForm.email || ''}
        onChange={(e) => onChange((f) => ({ ...f, email: e.target.value }))}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Input
          label="Nombres *"
          required
          value={editForm.firstName || ''}
          onChange={(e) => onChange((f) => ({ ...f, firstName: e.target.value }))}
        />
        <Input
          label="Apellidos *"
          required
          value={editForm.lastName || ''}
          onChange={(e) => onChange((f) => ({ ...f, lastName: e.target.value }))}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Select
          label="Tipo Documento"
          value={editForm.documentType || 'CC'}
          onChange={(e) =>
            onChange((f) => ({ ...f, documentType: e.target.value as DocumentType }))
          }
          options={[
            { value: 'CC', label: 'CC' },
            { value: 'TI', label: 'TI' },
            { value: 'CE', label: 'CE' },
            { value: 'PA', label: 'PA' },
          ]}
        />
        <Input
          label="Número Documento *"
          required
          value={editForm.documentNumber || ''}
          onChange={(e) => onChange((f) => ({ ...f, documentNumber: e.target.value }))}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Input
          label="Teléfono"
          value={editForm.phone || ''}
          onChange={(e) => onChange((f) => ({ ...f, phone: e.target.value }))}
        />
        <Input
          label="Dirección"
          value={editForm.address || ''}
          onChange={(e) => onChange((f) => ({ ...f, address: e.target.value }))}
        />
      </div>
      {user.role === 'student' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Input
            label="Correo Acudiente"
            type="email"
            value={editForm.guardianEmail || ''}
            onChange={(e) => onChange((f) => ({ ...f, guardianEmail: e.target.value }))}
          />
          <Input
            label="Teléfono Acudiente"
            value={editForm.guardianPhone || ''}
            onChange={(e) => onChange((f) => ({ ...f, guardianPhone: e.target.value }))}
          />
        </div>
      )}
      <Button type="submit" variant="primary" className="w-full" isLoading={isMutating}>
        Guardar Cambios
      </Button>
    </form>
  );
};
