import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '@/core/constants';
import type { AuthResponse, Ticket, Message, TicketStats } from '@/core/types';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('📤 Enviando requisição com token:', config.url, 'Token:', token.substring(0, 20) + '...');
  } else {
    console.warn('⚠️ Token não encontrado no localStorage para requisição:', config.url);
  }
  return config;
});

// Flag para evitar múltiplos redirecionamentos
let isRedirecting = false;

// Interceptor para tratar erros
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      console.error('❌ Erro 401 - Não autorizado:', error.config?.url);

      // Evitar loop de redirecionamento
      if (window.location.pathname !== '/login' && !isRedirecting) {
        isRedirecting = true;
        console.log('🔄 Redirecionando para login...');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        // Usar replace para evitar histórico de navegação e loops
        setTimeout(() => {
          window.location.replace('/login');
        }, 100);
      }
    }
    return Promise.reject(error);
  }
);

// Auth
export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/auth/login', { email, password });
    return data;
  },
};

// Tickets
export const ticketService = {
  getAll: async (): Promise<Ticket[]> => {
    const { data } = await api.get<Ticket[]>('/tickets');
    return data;
  },

  getById: async (id: string): Promise<Ticket> => {
    const { data } = await api.get<Ticket>(`/tickets/${id}`);
    return data;
  },

  create: async (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>): Promise<Ticket> => {
    const { data } = await api.post<Ticket>('/tickets', ticket);
    return data;
  },

  update: async (id: string, updates: Partial<Ticket>): Promise<Ticket> => {
    const { data } = await api.patch<Ticket>(`/tickets/${id}`, updates);
    return data;
  },

  getStats: async (): Promise<TicketStats> => {
    const { data } = await api.get<TicketStats>('/tickets/stats');
    return data;
  },
};

// Messages
export const messageService = {
  getByTicketId: async (ticketId: string): Promise<Message[]> => {
    const { data } = await api.get<Message[]>(`/messages?ticketId=${ticketId}`);
    return data;
  },

  create: async (message: Omit<Message, 'id' | 'createdAt'>): Promise<Message> => {
    const { data } = await api.post<Message>('/messages', message);
    return data;
  },
};

export default api;
