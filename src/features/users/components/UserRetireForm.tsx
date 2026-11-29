import React from 'react';
import { Button, Input } from '@/shared/components/ui';
import type { UserItem } from '../interfaces/users.types';

interface UserRetireFormProps {
  user: UserItem;
  retireReason: string;
  onReasonChange: (value: string) => void;
  cancelFutureSessions: boolean;
  onCancelFutureSessionsChange: (value: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
  isMutating: boolean;
}

export const UserRetireForm: React.FC<UserRetireFormProps> = ({
  user,
  retireReason,
  onReasonChange,
  cancelFutureSessions,
  onCancelFutureSessionsChange,
  onSubmit,
  isMutating,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <p className="text-xs text-slate-600">
        Revoca el acceso de <strong>{user.firstName} {user.lastName}</strong>, cierra sus matrículas/asignaciones y cancela alertas pendientes. No se permite si dirige un grupo activo o es el último administrador.
      </p>
      <Input
        label="Motivo del Retiro (Auditoría)"
        minLength={3}
        placeholder="Ej: Traslado de ciudad / Renuncia voluntaria"
        value={retireReason}
        onChange={(e) => onReasonChange(e.target.value)}
      />
      {(user.role === 'teacher' || user.role === 'group_director') && (
        <label className="flex items-center gap-2 text-xs text-slate-700 font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={cancelFutureSessions}
            onChange={(e) => onCancelFutureSessionsChange(e.target.checked)}
            className="rounded border-slate-300"
          />
          Cancelar sesiones futuras programadas sin asistencia
        </label>
      )}
      <Button type="submit" variant="danger" className="w-full" isLoading={isMutating}>
        Confirmar Retiro Institucional
      </Button>
    </form>
  );
};
