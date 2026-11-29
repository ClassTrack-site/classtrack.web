import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/shared/hooks/useAuth';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { authService } from '../services/auth.service';
import type { LoginResponseDto, UserSchoolProfile } from '../interfaces/auth.types';

interface UseAuthLoginOptions {
  onSuccess?: () => void;
}

export function useAuthLogin({ onSuccess }: UseAuthLoginOptions = {}) {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingLoginData, setPendingLoginData] = useState<LoginResponseDto | null>(null);
  const [isSchoolModalOpen, setIsSchoolModalOpen] = useState(false);

  const handleSuccessfulLogin = (data: LoginResponseDto, selectedProfile?: UserSchoolProfile) => {
    const finalData = {
      ...data,
      activeProfile: selectedProfile || data.activeProfile,
    };
    login(finalData);
    onSuccess?.();

    if (finalData.user.isGlobalAdmin) {
      navigate('/admin/dashboard', { replace: true });
    } else if (finalData.activeProfile?.role === 'teacher') {
      navigate('/teacher/today', { replace: true });
    } else if (finalData.activeProfile?.role === 'school_admin') {
      navigate('/dashboard', { replace: true });
    } else if (finalData.activeProfile?.role === 'student') {
      navigate('/student/schedule', { replace: true });
    } else {
      navigate('/', { replace: true });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMessage('Por favor ingresa tu correo y contraseña.');
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);
      const data = await authService.login({ email, password });

      if (!data.activeProfile && data.availableProfiles?.length > 1) {
        setPendingLoginData(data);
        setIsSchoolModalOpen(true);
        return;
      }

      handleSuccessfulLogin(data);
    } catch (err: unknown) {
      setErrorMessage(
        getApiErrorMessage(
          err,
          'Credenciales inválidas o servicio no disponible. Verifica tus datos de acceso.',
        ),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return {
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
  };
}
