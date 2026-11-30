import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Lock, AlertCircle, School } from 'lucide-react';
import {
  Badge,
  BottomSheet,
  Button,
  Input,
  InsetGroup,
  InsetItem,
} from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { useAuthLogin } from '../hooks/useAuthLogin';
import { AuthPageShell } from '../components/AuthPageShell';

export const LoginPage: React.FC = () => {
  const { isAuthenticated, user, activeProfile } = useAuth();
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
  } = useAuthLogin();

  if (isAuthenticated) {
    if (user?.isGlobalAdmin) return <Navigate to="/admin/dashboard" replace />;
    if (activeProfile?.role === 'teacher') return <Navigate to="/teacher/today" replace />;
    if (activeProfile?.role === 'school_admin') return <Navigate to="/dashboard" replace />;
    return <Navigate to="/student/schedule" replace />;
  }

  return (
    <AuthPageShell maxWidthClass="max-w-[1200px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Columna izquierda de bienvenida (Figma 02 · Acceso) */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
            MENOS GESTIÓN. MÁS EDUCACIÓN.
          </p>
          <h1 className="text-[40px] sm:text-[56px] xl:text-[64px] font-semibold tracking-tight text-text-primary leading-[1.08]">
            Tu colegio.
            <br />
            Más cerca.
          </h1>
          <p className="text-[16px] sm:text-[19px] text-text-secondary leading-relaxed max-w-[460px] mx-auto lg:mx-0">
            Un espacio para enseñar, acompañar y hacer que cada día cuente.
          </p>

          <div className="bg-surface rounded-[20px] p-6 max-w-[482px] mx-auto lg:mx-0 border border-border/80 flex items-center justify-between gap-4 text-left">
            <div className="space-y-1.5 min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                TU JORNADA
              </p>
              <p className="text-[19px] sm:text-[21px] font-semibold text-text-primary truncate">
                Matemáticas · 9-A
              </p>
              <p className="text-[13px] text-text-secondary">07:00–08:30 · Salón 201</p>
            </div>
            <Badge variant="sky" className="px-3.5 py-1.5 rounded-[10px] text-[12px]">
              Programada
            </Badge>
          </div>

          <p className="text-[12px] text-text-secondary">
            Administradores, docentes y estudiantes. Un mismo lugar.
          </p>
        </div>

        {/* Columna derecha: tarjeta de acceso */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-[488px] bg-surface rounded-[24px] p-7 sm:p-11 border border-border/80">
            <div className="h-14 w-14 rounded-[16px] bg-primary-soft text-primary flex items-center justify-center mb-6">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>

            <h2 className="text-[26px] sm:text-[28px] font-semibold tracking-tight text-text-primary leading-tight">
              Bienvenido de nuevo.
            </h2>
            <p className="text-[14px] text-text-secondary mt-2 mb-7">
              Ingresa con tu cuenta institucional.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMessage && (
                <div className="p-3.5 bg-danger-soft rounded-[12px] flex items-start gap-2.5 text-xs text-danger">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <Input
                label="Correo institucional"
                type="email"
                placeholder="nombre@colegio.edu.co"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div>
                <Input
                  label="Contraseña"
                  type="password"
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="flex justify-end mt-2.5">
                  <Link
                    to="/forgot-password"
                    className="text-[12px] font-medium text-primary hover:underline"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={isLoading}
              >
                Ingresar →
              </Button>
            </form>

            <p className="text-[12px] text-text-secondary mt-7">
              ¿Aún no tienes acceso? Contacta a tu colegio.
            </p>
          </div>
        </div>
      </div>

      {/* Selector multi-colegio condicional si aplica */}
      <BottomSheet
        isOpen={isSchoolModalOpen}
        onClose={() => setIsSchoolModalOpen(false)}
        title="Selecciona tu institución"
        subtitle="Tu usuario tiene perfiles en varios colegios activos"
      >
        <div className="space-y-3">
          <InsetGroup>
            {pendingLoginData?.availableProfiles?.map((profile) => (
              <InsetItem
                key={profile.schoolId}
                clickable
                onClick={() => {
                  if (pendingLoginData) {
                    handleSuccessfulLogin(pendingLoginData, profile);
                  }
                }}
                icon={<School className="h-4 w-4" />}
                title={profile.schoolName}
                subtitle={`Rol: ${profile.role}`}
                trailing={<Badge variant="sky">Entrar</Badge>}
              />
            ))}
          </InsetGroup>
        </div>
      </BottomSheet>
    </AuthPageShell>
  );
};
