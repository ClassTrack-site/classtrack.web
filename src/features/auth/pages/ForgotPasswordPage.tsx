import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button, Input } from '@/shared/components/ui';
import { useForgotPassword } from '../hooks/useForgotPassword';
import { AuthPageShell } from '../components/AuthPageShell';

const OTP_LENGTH = 6;

export const ForgotPasswordPage: React.FC = () => {
  const {
    step,
    setStep,
    email,
    setEmail,
    code,
    setCode,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    timeLeft,
    isLoading,
    errorMessage,
    isSuccess,
    handleSendCode,
    handleResetPassword,
    formatTime,
  } = useForgotPassword();

  const digitRefs = useRef<Array<HTMLInputElement | null>>([]);
  const paddedDigits = Array.from({ length: OTP_LENGTH }, (_, idx) => code[idx] || '');

  const updateOtpDigit = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, '');
    if (clean.length > 1) {
      const nextCode = clean.slice(0, OTP_LENGTH);
      setCode(nextCode);
      const focusTarget = Math.min(nextCode.length, OTP_LENGTH - 1);
      digitRefs.current[focusTarget]?.focus();
      return;
    }

    const chars = paddedDigits.slice();
    chars[index] = clean;
    setCode(chars.join(''));
    if (clean && index < OTP_LENGTH - 1) {
      digitRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !paddedDigits[index] && index > 0) {
      digitRefs.current[index - 1]?.focus();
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
              Contraseña restablecida
            </h1>
            <p className="text-[14px] text-text-secondary">
              Redirigiendo al acceso institucional...
            </p>
          </div>
        ) : step === 1 ? (
          <>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-primary mb-5">
              RECUPERACIÓN DE ACCESO
            </p>

            <div className="h-14 w-14 rounded-[16px] bg-primary-soft text-primary flex items-center justify-center mb-6">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="text-[26px] sm:text-[29px] font-semibold tracking-tight text-text-primary leading-tight">
              Recuperar acceso.
            </h1>
            <p className="text-[13px] text-text-secondary mt-2 mb-7">
              Ingresa tu correo institucional para enviarte un código de 6 dígitos.
            </p>

            <form onSubmit={handleSendCode} className="space-y-5">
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

              <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading}>
                Enviar código de verificación
              </Button>

              <div className="text-center pt-1">
                <Link
                  to="/login"
                  className="text-[12px] font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  ← Volver a iniciar sesión
                </Link>
              </div>
            </form>
          </>
        ) : (
          <>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-primary mb-5">
              RECUPERACIÓN DE ACCESO
            </p>

            <div className="h-14 w-14 rounded-[16px] bg-primary-soft text-primary flex items-center justify-center mb-6">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="text-[26px] sm:text-[29px] font-semibold tracking-tight text-text-primary leading-tight">
              Revisa tu correo.
            </h1>
            <p className="text-[13px] text-text-secondary mt-2">
              Ingresa el código de 6 dígitos que enviamos a
            </p>
            <p className="text-[13px] font-medium text-text-primary mt-1 break-all">{email}</p>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-[12px] text-primary hover:underline mt-2 cursor-pointer"
            >
              ← Cambiar correo
            </button>

            <form onSubmit={handleResetPassword} className="space-y-5 mt-6">
              {errorMessage && (
                <div className="p-3.5 bg-danger-soft rounded-[12px] flex items-start gap-2.5 text-xs text-danger">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div>
                <div className="grid grid-cols-6 gap-2" role="group" aria-label="Código de verificación">
                  {paddedDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        digitRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={OTP_LENGTH}
                      aria-label={`Dígito ${index + 1}`}
                      value={digit}
                      onChange={(e) => updateOtpDigit(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className="h-[54px] sm:h-[58px] w-full bg-input-surface border border-border-strong rounded-[10px] text-center text-[22px] sm:text-[24px] font-medium text-text-primary focus:bg-surface focus:border-primary focus:ring-3 focus:ring-focus-ring outline-hidden transition-all"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] mt-3">
                  <span className="text-text-secondary">
                    El código vence en {formatTime(timeLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="font-medium text-primary hover:underline cursor-pointer"
                  >
                    Reenviar código
                  </button>
                </div>
              </div>

              <Input
                label="Nueva contraseña"
                type="password"
                placeholder="••••••••••••"
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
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

              <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading}>
                Restablecer contraseña
              </Button>
            </form>
          </>
        )}
      </div>
    </AuthPageShell>
  );
};
