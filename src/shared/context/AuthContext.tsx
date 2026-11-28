import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '@/features/auth/services/auth.service';
import type {
  UserIdentity,
  UserSchoolProfile,
  LoginResponseDto,
  Role,
} from '@/features/auth/interfaces/auth.types';

interface AuthContextType {
  user: UserIdentity | null;
  activeProfile: UserSchoolProfile | null;
  availableProfiles: UserSchoolProfile[];
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginResponseDto) => void;
  switchProfile: (profile: UserSchoolProfile) => void;
  logout: () => void;
  hasRole: (roles: Role[]) => boolean;
  isGroupDirector: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserIdentity | null>(null);
  const [activeProfile, setActiveProfile] = useState<UserSchoolProfile | null>(null);
  const [availableProfiles, setAvailableProfiles] = useState<UserSchoolProfile[]>([]);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    const restoreSession = async () => {
      try {
        localStorage.removeItem('classtrack_token');
        const isDemoMode = localStorage.getItem('classtrack_demo_mode') === '1';
        const storedUser = localStorage.getItem('classtrack_user');
        const storedActiveProfile = localStorage.getItem('classtrack_profile');
        const storedProfiles = localStorage.getItem('classtrack_profiles');

        if (storedUser) {
          if (isMounted) {
            setUser(JSON.parse(storedUser));
            if (storedActiveProfile) setActiveProfile(JSON.parse(storedActiveProfile));
            if (storedProfiles) setAvailableProfiles(JSON.parse(storedProfiles));
          }

          if (!isDemoMode) {
            await authService.getProfile();
          }
        }
      } catch (e) {
        console.error('Error restaurando sesión:', e);
        if (isMounted) {
          setUser(null);
          setActiveProfile(null);
          setAvailableProfiles([]);
        }
        localStorage.removeItem('classtrack_demo_mode');
        localStorage.removeItem('classtrack_user');
        localStorage.removeItem('classtrack_profile');
        localStorage.removeItem('classtrack_profiles');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void restoreSession();
    return () => {
      isMounted = false;
    };
  }, []);

  const login = (data: LoginResponseDto) => {
    const isMockDemo = Boolean(data.accessToken?.startsWith('mock_'));
    if (isMockDemo) {
      localStorage.setItem('classtrack_demo_mode', '1');
    } else {
      localStorage.removeItem('classtrack_demo_mode');
    }

    setToken(null);
    setUser(data.user);
    setActiveProfile(data.activeProfile);
    setAvailableProfiles(data.availableProfiles || []);

    localStorage.removeItem('classtrack_token');
    localStorage.setItem('classtrack_user', JSON.stringify(data.user));
    if (data.activeProfile) {
      localStorage.setItem('classtrack_profile', JSON.stringify(data.activeProfile));
    } else {
      localStorage.removeItem('classtrack_profile');
    }
    if (data.availableProfiles) {
      localStorage.setItem('classtrack_profiles', JSON.stringify(data.availableProfiles));
    }
  };

  const switchProfile = (profile: UserSchoolProfile) => {
    setActiveProfile(profile);
    localStorage.setItem('classtrack_profile', JSON.stringify(profile));
    // Si cambia de colegio, recargar para refrescar contexto limpio
    window.location.reload();
  };

  const logout = () => {
    const isDemoMode = localStorage.getItem('classtrack_demo_mode') === '1';
    if (!isDemoMode) {
      void authService.logout().catch(() => {});
    }
    setToken(null);
    setUser(null);
    setActiveProfile(null);
    setAvailableProfiles([]);
    localStorage.removeItem('classtrack_token');
    localStorage.removeItem('classtrack_demo_mode');
    localStorage.removeItem('classtrack_user');
    localStorage.removeItem('classtrack_profile');
    localStorage.removeItem('classtrack_profiles');
    localStorage.removeItem('classtrack_override_slug');
    window.location.href = '/login';
  };

  const hasRole = (roles: Role[]): boolean => {
    if (!user) return false;
    if (user.isGlobalAdmin) return roles.includes('general_admin');
    if (!activeProfile) return false;
    return roles.includes(activeProfile.role);
  };

  const isGroupDirector = Boolean(activeProfile?.isGroupDirector);

  return (
    <AuthContext.Provider
      value={{
        user,
        activeProfile,
        availableProfiles,
        token,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        switchProfile,
        logout,
        hasRole,
        isGroupDirector,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser utilizado dentro de un AuthProvider');
  }
  return context;
};
