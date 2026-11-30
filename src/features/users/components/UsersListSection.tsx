import React from 'react';
import { Mail } from 'lucide-react';
import { Badge, Card, PaginationBar } from '@/shared/components/ui';
import type { PaginationMeta } from '@/shared/types/api.types';
import type { UserItem } from '../interfaces/users.types';

interface UsersListSectionProps {
  groupTitle: string;
  statusFilter: 'all' | 'active' | 'inactive';
  users: UserItem[];
  meta: PaginationMeta | null;
  onSelectUser: (userId: string) => void;
  onResendActivation: (userId: string, fullName: string) => void;
  onPageChange: React.Dispatch<React.SetStateAction<number>>;
}

export const UsersListSection: React.FC<UsersListSectionProps> = ({
  groupTitle,
  statusFilter,
  users,
  meta,
  onSelectUser,
  onResendActivation,
  onPageChange,
}) => {
  const total = meta?.total ?? users.length;
  const countBadgeText =
    statusFilter === 'active'
      ? `${total} activos`
      : statusFilter === 'inactive'
        ? `${total} retirados`
        : `${total} registrados`;

  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div>
        <div className="flex items-center gap-3">
          <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
            {groupTitle}
          </h2>
          <Badge variant="neutral" size="sm">
            {countBadgeText}
          </Badge>
        </div>
        <p className="text-[12px] text-text-secondary mt-1">
          Gestiona perfiles y acceso institucional
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[700px]">
          <div className="bg-surface-subtle rounded-[8px] px-3.5 py-2.5 grid grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
            <span className="col-span-5">NOMBRE Y CORREO</span>
            <span className="col-span-2">DOCUMENTO</span>
            <span className="col-span-2">ESTADO</span>
            <span className="col-span-2">CUENTA</span>
            <span className="col-span-1 text-right" />
          </div>

          <div className="divide-y divide-border">
            {users.map((user) => (
              <div
                key={user.id}
                className="px-3.5 py-3.5 grid grid-cols-12 items-center gap-3 text-[13px]"
              >
                <div className="col-span-5 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-text-primary truncate">
                      {user.firstName} {user.lastName}
                    </p>
                    {user.isGroupDirector && (
                      <Badge variant="sky" size="sm">
                        Director
                      </Badge>
                    )}
                  </div>
                  <p className="text-[11px] text-text-secondary truncate mt-0.5">{user.email}</p>
                </div>

                <span className="col-span-2 text-[12px] text-text-body tabular-nums">
                  {user.documentType} {user.documentNumber}
                </span>

                <div className="col-span-2">
                  <Badge variant={user.isActive ? 'present' : 'neutral'} size="sm">
                    {user.isActive ? 'Activo' : 'Retirado'}
                  </Badge>
                </div>

                <div className="col-span-2 flex items-center gap-1.5">
                  <Badge variant={user.isIdentityActive ? 'neutral' : 'warning'} size="sm">
                    {user.isIdentityActive ? 'Activada' : 'Pendiente'}
                  </Badge>
                  {user.isActive && !user.isIdentityActive && (
                    <button
                      type="button"
                      title="Reenviar correo de activación"
                      aria-label={`Reenviar correo de activación a ${user.firstName} ${user.lastName}`}
                      onClick={() =>
                        onResendActivation(user.id, `${user.firstName} ${user.lastName}`)
                      }
                      className="h-7 w-7 rounded-[7px] hover:bg-warning-soft text-warning flex items-center justify-center cursor-pointer"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="col-span-1 text-right">
                  <button
                    type="button"
                    onClick={() => onSelectUser(user.id)}
                    className="text-[12px] font-medium text-primary hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Ver perfil →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PaginationBar
        page={meta?.page ?? 1}
        totalPages={meta?.totalPages ?? 1}
        total={total}
        pageSize={meta?.limit ?? users.length}
        itemLabel={groupTitle.toLowerCase()}
        onPageChange={(p) => onPageChange(p)}
      />
    </Card>
  );
};
