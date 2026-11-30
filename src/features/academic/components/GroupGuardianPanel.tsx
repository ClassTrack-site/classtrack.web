import React from 'react';
import { Loader2 } from 'lucide-react';
import { Badge, Card } from '@/shared/components/ui';
import type { UserItem } from '@/features/users';
import type { GroupEnrollmentItem } from '../interfaces/academic.types';

interface GroupGuardianPanelProps {
  student: GroupEnrollmentItem | null;
  profile: UserItem | null;
  isLoading: boolean;
}

export const GroupGuardianPanel: React.FC<GroupGuardianPanelProps> = ({
  student,
  profile,
  isLoading,
}) => {
  return (
    <Card className="p-6 space-y-5 sticky top-[96px]">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
        CONTACTO DEL ACUDIENTE
      </p>

      {!student ? (
        <p className="text-[13px] text-text-secondary py-6">
          Selecciona un estudiante de la lista y toca &quot;Ver acudiente&quot; para consultar sus
          datos de contacto.
        </p>
      ) : (
        <>
          <div className="space-y-2.5">
            <h3 className="text-[21px] font-semibold text-text-primary tracking-tight">
              {student.firstName} {student.lastName}
            </h3>
            <Badge variant="neutral" size="sm">
              Solo lectura
            </Badge>
          </div>

          <div className="h-px bg-border-subtle" />

          {isLoading ? (
            <div className="py-6 flex items-center gap-2 text-xs text-text-secondary">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span>Consultando contacto del acudiente...</span>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
                  CORREO ELECTRÓNICO
                </p>
                <p className="text-[13px] font-medium text-primary mt-1 break-all">
                  {profile?.guardianEmail || 'No registrado'}
                </p>
              </div>

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
                  TELÉFONO
                </p>
                <p className="text-[14px] font-medium text-text-primary mt-1">
                  {profile?.guardianPhone || 'No registrado'}
                </p>
              </div>
            </div>
          )}

          <div className="bg-surface-subtle rounded-[12px] p-4 space-y-1.5">
            <p className="text-[13px] font-medium text-text-body">Siempre cerca de su proceso.</p>
            <p className="text-[12px] text-text-secondary leading-relaxed">
              Para actualizar estos datos, contacta al administrador del colegio.
            </p>
          </div>
        </>
      )}
    </Card>
  );
};
