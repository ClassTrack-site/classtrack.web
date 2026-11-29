import React from 'react';
import { Badge, Button, InsetGroup, InsetItem } from '@/shared/components/ui';
import { Users, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PaginationMeta } from '@/shared/types/api.types';
import type { TenantUserRole, UserItem } from '../interfaces/users.types';

interface UsersListSectionProps {
  groupTitle: string;
  roleFilter: TenantUserRole;
  users: UserItem[];
  meta: PaginationMeta | null;
  onSelectUser: (userId: string) => void;
  onResendActivation: (userId: string, fullName: string) => void;
  onPageChange: React.Dispatch<React.SetStateAction<number>>;
}

export const UsersListSection: React.FC<UsersListSectionProps> = ({
  groupTitle,
  roleFilter,
  users,
  meta,
  onSelectUser,
  onResendActivation,
  onPageChange,
}) => {
  return (
    <>
      <InsetGroup
        title={`${groupTitle} (${meta?.total ?? users.length})`}
        footer="Toca cualquier usuario para ver detalles, editar datos, retirar o reactivar su cuenta."
      >
        {users.map((user) => (
          <InsetItem
            key={user.id}
            clickable
            onClick={() => onSelectUser(user.id)}
            title={`${user.firstName} ${user.lastName}`}
            subtitle={`${user.email} • ${user.documentType} ${user.documentNumber}${user.phone ? ` • ${user.phone}` : ''}${user.guardianEmail ? ` • Acudiente: ${user.guardianEmail}` : ''}`}
            icon={<Users className="h-4 w-4" />}
            iconBg={
              roleFilter === 'teacher'
                ? 'bg-purple-100 text-purple-700'
                : roleFilter === 'school_admin'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-sky-100 text-primary'
            }
            trailing={
              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                {user.isGroupDirector && (
                  <Badge variant="sky" size="sm">
                    Director
                  </Badge>
                )}
                <Badge variant={user.isActive ? 'present' : 'neutral'} size="sm">
                  {user.isActive ? 'Activo' : 'Retirado'}
                </Badge>
                {user.isActive && !user.isIdentityActive && (
                  <Button
                    size="sm"
                    variant="ghost"
                    title="Reenviar correo de activación"
                    aria-label={`Reenviar correo de activación a ${user.firstName} ${user.lastName}`}
                    onClick={() =>
                      onResendActivation(user.id, `${user.firstName} ${user.lastName}`)
                    }
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-500" />
                  </Button>
                )}
              </div>
            }
          />
        ))}
      </InsetGroup>

      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <Button
            size="sm"
            variant="outline"
            disabled={!meta.hasPrevPage}
            onClick={() => onPageChange((p) => Math.max(1, p - 1))}
            leftIcon={<ChevronLeft className="h-4 w-4" />}
          >
            Anterior
          </Button>
          <span className="text-xs font-semibold text-slate-500">
            Página {meta.page} de {meta.totalPages}
          </span>
          <Button
            size="sm"
            variant="outline"
            disabled={!meta.hasNextPage}
            onClick={() => onPageChange((p) => p + 1)}
            rightIcon={<ChevronRight className="h-4 w-4" />}
          >
            Siguiente
          </Button>
        </div>
      )}
    </>
  );
};
