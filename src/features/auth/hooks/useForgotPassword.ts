import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { authService } from '../services/auth.service';

export function useForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [timeLeft, setTimeLeft] = useState(300);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    if (step === 2 && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [step, timeLeft]);

  const handleSendCode = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage('Ingresa tu correo institucional.');
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);
      await authService.forgotPassword(email);
      setStep(2);
      setTimeLeft(300);
    } catch (err: unknown) {
      setErrorMessage(
        getApiErrorMessage(err, 'Error solicitando código. Inténtalo más tarde.'),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) {
      setErrorMessage('El código debe ser de 6 dígitos numéricos.');
      return;
    }
    if (newPassword.length < 8) {
      setErrorMessage('La contraseña debe tener mínimo 8 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden.');
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);
      await authService.resetPassword(email, code, newPassword);
      setIsSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: unknown) {
      setErrorMessage(
        getApiErrorMessage(err, 'Código inválido o expirado. Solicita uno nuevo.'),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return {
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
  };
}
