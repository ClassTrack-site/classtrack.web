import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button, Input } from '@/shared/components/ui';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { authService } from '../services/auth.service';
import { AuthPageShell } from '../components/AuthPageShell';

export const ActivateAccountPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      setErrorMessage('Token de activación faltante o inválido.');
      return;
    }
    if (password.length < 8) {
      setErrorMessage('La contraseña debe tener mínimo 8 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden.');
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);
      await authService.activate(token, password);
      setIsSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: unknown) {
      setErrorMessage(
        getApiErrorMessage(err, 'El enlace de activación caducó (más de 48h) o es inválido.'),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthPageShell>
      <div className="w-full max-w-[520px] mx-auto bg-surface rounded-[24px] p-7 sm:p-12 border border-border/80">
        {isSuccess ? (
          <div className="text-center space-y-3 py-8">
            <div className="h-14 w-14 rounded-[16px] bg-success-soft text-success mx-auto flex items-center justify-center">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h1 className="text-[24px] font-semibold text-text-primary tracking-tight">
              Cuenta activada con éxito
            </h1>
            <p className="text-[14px] text-text-secondary">
              Redirigiendo al acceso institucional...
            </p>
          </div>
        ) : (
          <>
            <div className="h-14 w-14 rounded-[16px] bg-primary-soft text-primary flex items-center justify-center mb-6">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="text-[26px] sm:text-[28px] font-semibold tracking-tight text-text-primary leading-tight">
              Tu cuenta, lista para empezar.
            </h1>
            <p className="text-[14px] text-text-secondary mt-3 mb-7 leading-relaxed">
              Crea una contraseña para activar tu acceso a ClassTrack.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMessage && (
                <div className="p-3.5 bg-danger-soft rounded-[12px] flex items-start gap-2.5 text-xs text-danger">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <Input
                label="Nueva contraseña"
                type="password"
                placeholder="••••••••••••"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                hint="Usa al menos 8 caracteres."
                required
              />

              <Input
                label="Confirmar contraseña"
                type="password"
                placeholder="••••••••••••"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-2"
                isLoading={isLoading}
              >
                Activar mi cuenta
              </Button>
            </form>

            <p className="text-[11px] text-text-secondary mt-7">
              El enlace de activación tiene una vigencia de 48 horas.
            </p>
          </>
        )}
      </div>
    </AuthPageShell>
  );
};
