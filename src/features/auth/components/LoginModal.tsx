import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Button,
  Input,
  Badge,
  BottomSheet,
  InsetGroup,
  InsetItem,
} from '@/shared/components/ui';
import { Mail, Lock, LogIn, AlertCircle, School } from 'lucide-react';
import { useAuthLogin } from '../hooks/useAuthLogin';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const {
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    errorMessage,
    pendingLoginData,
    isSchoolModalOpen,
    setIsSchoolModalOpen,
    handleSuccessfulLogin,
    handleSubmit,
  } = useAuthLogin({ onSuccess: onClose });

  return (
    <>
      <BottomSheet
        isOpen={isOpen}
        onClose={onClose}
        title="Acceso a ClassTrack"
        subtitle="Ingresa con tus credenciales institucionales"
      >
        <div className="space-y-4">
          {/* Logo Oficial de ClassTrack */}
          <div className="text-center pb-1">
            <img
              src="/logo.png"
              alt="ClassTrack"
              className="h-10 w-auto object-contain mx-auto mb-1"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200/60 rounded-2xl flex items-start gap-2.5 text-xs text-rose-700 animate-in fade-in duration-150">
                <AlertCircle className="h-4 w-4 shrink-0 text-danger mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <Input
              label="Correo Institucional"
              type="email"
              placeholder="tu.correo@colegio.edu.co"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="h-4 w-4" />}
              required
            />

            <div>
              <Input
                label="Contraseña"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="h-4 w-4" />}
                required
              />
              <div className="flex justify-end mt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/forgot-password');
                  }}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full font-bold shadow-md shadow-sky-500/20"
              isLoading={isLoading}
              leftIcon={<LogIn className="h-4 w-4" />}
            >
              Iniciar Sesión
            </Button>
          </form>

          <div className="pt-2 text-center text-xs text-slate-400">
            <span>ClassTrack • Acceso Seguro por Cifrado JWT</span>
          </div>
        </div>
      </BottomSheet>

      {/* Selector de Colegio Condicional (Multi-Tenancy) */}
      <BottomSheet
        isOpen={isSchoolModalOpen}
        onClose={() => setIsSchoolModalOpen(false)}
        title="Selecciona tu Institución"
        subtitle="Tu usuario tiene perfiles en varios colegios activos"
      >
        <div className="space-y-3">
          <InsetGroup>
            {pendingLoginData?.availableProfiles.map((profile) => (
              <InsetItem
                key={profile.schoolId}
                title={profile.schoolName}
                subtitle={`Rol: ${profile.role.toUpperCase()}`}
                icon={<School className="h-4 w-4" />}
                clickable
                onClick={() => {
                  setIsSchoolModalOpen(false);
                  if (pendingLoginData) {
                    handleSuccessfulLogin(pendingLoginData, profile);
                  }
                }}
                trailing={<Badge variant="sky">Ingresar</Badge>}
              />
            ))}
          </InsetGroup>
        </div>
      </BottomSheet>
    </>
  );
};
