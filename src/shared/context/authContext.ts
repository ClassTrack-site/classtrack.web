import { createContext } from 'react';
import type {
  LoginResponseDto,
  Role,
  UserIdentity,
  UserSchoolProfile,
} from '@/shared/types/auth.types';

export interface AuthContextType {
  user: UserIdentity | null;
  activeProfile: UserSchoolProfile | null;
  availableProfiles: UserSchoolProfile[];
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginResponseDto) => void;
  switchProfile: (profile: UserSchoolProfile) => void;
  logout: () => void;
  hasRole: (roles: Role[]) => boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
