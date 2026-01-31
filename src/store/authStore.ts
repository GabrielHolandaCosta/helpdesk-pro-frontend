import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/core/types';
import { authService } from '@/shared/api';
import toast from 'react-hot-toast';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: () => boolean;
  isSupport: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await authService.login(email, password);
          console.log('✅ Login response:', response);
          
          // Salvar token no localStorage manualmente para garantir
          localStorage.setItem('token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));
          
          console.log('💾 Token salvo no localStorage:', response.token);
          console.log('💾 User salvo no localStorage:', response.user);
          
          set({
            user: response.user,
            token: response.token,
            isLoading: false,
          });
          toast.success('Login realizado com sucesso!');
        } catch (error: any) {
          set({ isLoading: false });
          toast.error(error.response?.data?.message || 'Erro ao fazer login');
          throw error;
        }
      },

      logout: () => {
        set({ user: null, token: null });
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        toast.success('Logout realizado com sucesso!');
      },

      isAuthenticated: () => {
        return !!get().user && !!get().token;
      },

      isSupport: () => {
        return get().user?.role === 'Support';
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);

