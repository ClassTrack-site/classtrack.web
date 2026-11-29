import React from 'react';
import { Badge, Button } from '@/shared/components/ui';
import { Mail, FileSpreadsheet } from 'lucide-react';
import type { UserItem } from '../interfaces/users.types';

interface UserSummaryViewProps {
  user: UserItem;
  isMutating: boolean;
  onResendActivation: (id: string, name: string) => void;
  onDownloadStudentReport: (student: UserItem) => void;
}

export const UserSummaryView: React.FC<UserSummaryViewProps> = ({
  user,
  isMutating,
  onResendActivation,
  onDownloadStudentReport,
}) => {
  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-2 gap-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
        <div>
          <span className="text-slate-400 block">Estado Institucional</span>
          <Badge variant={user.isActive ? 'present' : 'neutral'} size="sm" className="mt-0.5">
            {user.isActive ? 'Activo' : 'Retirado'}
          </Badge>
        </div>
        <div>
          <span className="text-slate-400 block">Activación Cuenta</span>
          <Badge
            variant={user.isIdentityActive ? 'present' : 'warning'}
            size="sm"
            className="mt-0.5"
          >
            {user.isIdentityActive ? 'Activada' : 'Pendiente'}
          </Badge>
        </div>
        <div className="col-span-2">
          <span className="text-slate-400 block">Correo Electrónico</span>
          <span className="font-bold text-slate-800">{user.email}</span>
        </div>
        <div>
          <span className="text-slate-400 block">Teléfono</span>
          <span className="font-bold text-slate-800">{user.phone || 'N/A'}</span>
        </div>
        <div>
          <span className="text-slate-400 block">Dirección</span>
          <span className="font-bold text-slate-800">{user.address || 'N/A'}</span>
        </div>
        {user.role === 'student' && (
          <>
            <div>
              <span className="text-slate-400 block">Correo Acudiente</span>
              <span className="font-bold text-slate-800">
                {user.guardianEmail || 'Sin registrar'}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">Teléfono Acudiente</span>
              <span className="font-bold text-slate-800">
                {user.guardianPhone || 'Sin registrar'}
              </span>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {user.isActive && !user.isIdentityActive && (
          <Button
            size="sm"
            variant="secondary"
            className="flex-1"
            leftIcon={<Mail className="h-4 w-4" />}
            onClick={() => onResendActivation(user.id, `${user.firstName} ${user.lastName}`)}
          >
            Reenviar Activación
          </Button>
        )}
        {user.role === 'student' && (
          <Button
            size="sm"
            variant="primary"
            className="flex-1"
            leftIcon={<FileSpreadsheet className="h-4 w-4" />}
            isLoading={isMutating}
            onClick={() => onDownloadStudentReport(user)}
          >
            Exportar Boletín (.xlsx)
          </Button>
        )}
      </div>
    </div>
  );
};
