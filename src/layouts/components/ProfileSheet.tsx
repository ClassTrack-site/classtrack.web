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
      title="Mi Perfil"
      subtitle={user?.email}
    >
      <div className="space-y-4">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-sky-500 to-sky-400 text-white font-bold flex items-center justify-center text-sm shadow-xs shadow-sky-500/20">
            {user?.firstName?.charAt(0)}
            {user?.lastName?.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-slate-900 truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-slate-500 truncate">
              {activeProfile
                ? `${activeProfile.role.toUpperCase()} • Doc: ${activeProfile.documentNumber || 'N/A'}`
                : 'Super Administrador'}
            </p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <KeyRound className="h-4 w-4 text-primary" />
            <span>Cambiar Contraseña</span>
          </div>
          <form onSubmit={handleChangePassword} className="space-y-2">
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
                  passwordStatus.type === 'ok' ? 'text-emerald-700' : 'text-rose-600'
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
              Actualizar Contraseña
            </Button>
          </form>
        </div>

        <InsetGroup title="Opciones de Sesión">
          <InsetItem
            title="Cerrar Sesión"
            icon={<LogOut className="h-4 w-4" />}
            iconBg="bg-rose-100 text-rose-600"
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
