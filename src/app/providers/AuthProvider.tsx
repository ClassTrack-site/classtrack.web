import React, { useState, useEffect } from 'react';
import { authService } from '@/features/auth';
import { AuthContext } from '@/shared/context/authContext';
import type {
  UserIdentity,
  UserSchoolProfile,
  LoginResponseDto,
  Role,
} from '@/shared/types/auth.types';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserIdentity | null>(null);
  const [activeProfile, setActiveProfile] = useState<UserSchoolProfile | null>(null);
  const [availableProfiles, setAvailableProfiles] = useState<UserSchoolProfile[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    const restoreSession = async () => {
      try {
        const storedUser = localStorage.getItem('classtrack_user');
        const storedActiveProfile = localStorage.getItem('classtrack_profile');
        const storedProfiles = localStorage.getItem('classtrack_profiles');

        if (storedUser) {
          if (isMounted) {
            setUser(JSON.parse(storedUser));
            if (storedActiveProfile) setActiveProfile(JSON.parse(storedActiveProfile));
            if (storedProfiles) setAvailableProfiles(JSON.parse(storedProfiles));
          }
          await authService.getProfile();
        }
      } catch (e) {
        console.error('Error restaurando sesión:', e);
        if (isMounted) {
          setUser(null);
          setActiveProfile(null);
          setAvailableProfiles([]);
        }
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
    setUser(data.user);
    setActiveProfile(data.activeProfile);
    setAvailableProfiles(data.availableProfiles || []);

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
    window.location.reload();
  };

  const logout = () => {
    void authService.logout().catch(() => {});
    setUser(null);
    setActiveProfile(null);
    setAvailableProfiles([]);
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

  return (
    <AuthContext.Provider
      value={{
        user,
        activeProfile,
        availableProfiles,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        switchProfile,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
