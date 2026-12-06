import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile } from '@/types';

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
      const res = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        setCurrentUser(null);
        return;
      }
      const data = await res.json();
      setCurrentUser(data.user || null);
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
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), credential: credential.trim() }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.user) {
        return {
          success: false,
          message: data.message || 'Invalid email or roll number. Please check your credentials.',
        };
      }

      setCurrentUser(data.user);
      return { success: true, user: data.user };
    } catch {
      return {
        success: false,
        message: 'Unable to reach authentication server. Please try again.',
      };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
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
      const res = await fetch('/api/auth/set-password', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentCredential, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { success: false, message: data.message || 'Failed to update private password.' };
      }
      if (data.user) {
        setCurrentUser(data.user);
      }
      return { success: true, user: data.user, message: data.message };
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
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, resetCode, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { success: false, message: data.message || 'Failed to reset password.' };
      }
      return { success: true, message: data.message };
    } catch {
      return { success: false, message: 'Network error while resetting password.' };
    }
  };

  const updateProfile = async (
    updates: Partial<Pick<UserProfile, 'fullName' | 'bio' | 'avatarUrl'>>
  ): Promise<boolean> => {
    if (!currentUser) return false;
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!res.ok) return false;
      const data = await res.json();
      if (data.user) {
        setCurrentUser(data.user);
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
