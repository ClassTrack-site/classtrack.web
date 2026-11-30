import React, { useState } from 'react';
import { BottomSheet, InsetGroup, InsetItem, Button, Input } from '@/shared/components/ui';
import { authService } from '@/features/auth';
import { getApiErrorMessage } from '@/shared/types/api.types';
import type { UserIdentity, UserSchoolProfile } from '@/shared/types/auth.types';
import { KeyRound, LogOut } from 'lucide-react';

interface ProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserIdentity | null;
  activeProfile: UserSchoolProfile | null;
  onLogout: () => void;
}

export const ProfileSheet: React.FC<ProfileSheetProps> = ({
  isOpen,
  onClose,
  user,
  activeProfile,
  onLogout,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsChangingPassword(true);
      setPasswordStatus(null);
      const res = await authService.changePassword(currentPassword, newPassword);
      setPasswordStatus({ type: 'ok', text: res.message || 'Contraseña actualizada.' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: unknown) {
      setPasswordStatus({
        type: 'err',
        text: getApiErrorMessage(err, 'No fue posible cambiar la contraseña.'),
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Mi perfil"
      subtitle={user?.email}
    >
      <div className="space-y-5">
        <div className="p-4 bg-surface-subtle rounded-[14px] flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-[12px] bg-primary-soft text-primary-hover font-semibold flex items-center justify-center text-sm shrink-0">
            {user?.firstName?.charAt(0)}
            {user?.lastName?.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold text-text-primary truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-text-secondary truncate mt-0.5">
              {activeProfile
                ? `${activeProfile.role.toUpperCase()} · Doc: ${activeProfile.documentNumber || 'N/A'}`
                : 'Superadministrador'}
            </p>
          </div>
        </div>

        <div className="p-4 bg-surface-subtle rounded-[14px] space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-text-primary">
            <KeyRound className="h-4 w-4 text-primary" />
            <span>Cambiar contraseña</span>
          </div>
          <form onSubmit={handleChangePassword} className="space-y-3">
            <Input
              type="password"
              aria-label="Contraseña actual"
              placeholder="Contraseña actual"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <Input
              type="password"
              aria-label="Nueva contraseña"
              placeholder="Nueva contraseña (mín. 8 caracteres)"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            {passwordStatus && (
              <p
                className={`text-xs font-medium ${
                  passwordStatus.type === 'ok' ? 'text-success' : 'text-danger'
                }`}
              >
                {passwordStatus.text}
              </p>
            )}
            <Button
              type="submit"
              size="sm"
              variant="secondary"
              className="w-full"
              isLoading={isChangingPassword}
            >
              Actualizar contraseña
            </Button>
          </form>
        </div>

        <InsetGroup title="Opciones de sesión">
          <InsetItem
            title="Cerrar sesión"
            icon={<LogOut className="h-4 w-4" />}
            iconBg="bg-danger-soft text-danger"
            clickable
            onClick={() => {
              onClose();
              onLogout();
            }}
          />
        </InsetGroup>
      </div>
    </BottomSheet>
  );
};
