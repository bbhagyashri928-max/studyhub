import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile } from '@/types';
import { backendApi } from '@/services/backendApi';

interface AuthResult {
  success: boolean;
  user?: UserProfile;
  message?: string;
}

interface AuthContextType {
  currentUser: UserProfile | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, credential: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  setPrivatePassword: (currentCredential: string, newPassword: string) => Promise<AuthResult>;
  resetPasswordWithCode: (email: string, resetCode: string, newPassword: string) => Promise<AuthResult>;
  updateProfile: (updates: Partial<Pick<UserProfile, 'fullName' | 'bio' | 'avatarUrl'>>) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    try {
      const user = await backendApi.getSessionUser();
      setCurrentUser(user);
    } catch {
      setCurrentUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const login = async (email: string, credential: string): Promise<AuthResult> => {
    try {
      const result = await backendApi.login(email, credential);
      if (!result.ok || !result.user) {
        return {
          success: false,
          message: result.message || 'Invalid email or roll number. Please check your credentials.',
        };
      }

      setCurrentUser(result.user);
      return { success: true, user: result.user };
    } catch {
      return {
        success: false,
        message: 'Unable to reach authentication server. Please try again.',
      };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await backendApi.logout();
    } catch {
      // Clear client state even if request fails
    }
    setCurrentUser(null);
    try {
      sessionStorage.removeItem('codeviva_nav_session_v1');
      sessionStorage.removeItem('codeviva_view_state_v1');
      window.history.replaceState(null, '', '/');
    } catch {
      // ignore
    }
  };

  const setPrivatePassword = async (currentCredential: string, newPassword: string): Promise<AuthResult> => {
    try {
      const result = await backendApi.setPrivatePassword(currentCredential, newPassword);
      if (!result.ok) {
        return { success: false, message: result.message || 'Failed to update private password.' };
      }
      if (result.user) {
        setCurrentUser(result.user);
      }
      return { success: true, user: result.user, message: result.message };
    } catch {
      return { success: false, message: 'Network error while updating password.' };
    }
  };

  const resetPasswordWithCode = async (
    email: string,
    resetCode: string,
    newPassword: string
  ): Promise<AuthResult> => {
    try {
      const result = await backendApi.resetPasswordWithCode(email, resetCode, newPassword);
      if (!result.ok) {
        return { success: false, message: result.message || 'Failed to reset password.' };
      }
      return { success: true, message: result.message };
    } catch {
      return { success: false, message: 'Network error while resetting password.' };
    }
  };

  const updateProfile = async (
    updates: Partial<Pick<UserProfile, 'fullName' | 'bio' | 'avatarUrl'>>
  ): Promise<boolean> => {
    if (!currentUser) return false;
    try {
      const result = await backendApi.updateProfile(currentUser, updates);
      if (result.ok && result.user) {
        setCurrentUser(result.user);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        isAdmin: currentUser?.role === 'ADMIN',
        isLoading,
        login,
        logout,
        refreshSession,
        setPrivatePassword,
        resetPasswordWithCode,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
