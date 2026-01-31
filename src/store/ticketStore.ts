import { create } from 'zustand';
import type { Ticket, TicketStats } from '@/core/types';
import { ticketService, messageService } from '@/shared/api';
import toast from 'react-hot-toast';

interface TicketState {
  tickets: Ticket[];
  currentTicket: Ticket | null;
  stats: TicketStats | null;
  isLoading: boolean;
  fetchTickets: () => Promise<void>;
  fetchTicketById: (id: string) => Promise<void>;
  createTicket: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTicket: (id: string, updates: Partial<Ticket>) => Promise<void>;
  fetchStats: () => Promise<void>;
  addMessageToTicket: (ticketId: string, content: string, author: string, role: 'User' | 'Support') => Promise<void>;
}

export const useTicketStore = create<TicketState>((set, get) => ({
  tickets: [],
  currentTicket: null,
  stats: null,
  isLoading: false,

  fetchTickets: async () => {
    // Evitar múltiplas requisições simultâneas
    if (get().isLoading) {
      console.log('⏸️ Requisição já em andamento, ignorando...');
      return;
    }
    
    // Verificar se há token antes de fazer requisição
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('❌ Token não encontrado no localStorage!');
      return;
    }
    
    set({ isLoading: true });
    try {
      console.log('📥 Buscando tickets... Token:', token.substring(0, 20) + '...');
      const tickets = await ticketService.getAll();
      console.log('✅ Tickets carregados:', tickets.length);
      set({ tickets, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      console.error('❌ Erro ao carregar tickets:', error.response?.status, error.message);
      // Só mostrar erro se não for 401 (que já redireciona)
      if (error.response?.status !== 401) {
        toast.error('Erro ao carregar chamados');
      } else {
        // Se for 401, não fazer nada - o interceptor já vai redirecionar
        console.log('🔄 Erro 401 detectado, aguardando redirecionamento...');
      }
    }
  },

  fetchTicketById: async (id: string) => {
    set({ isLoading: true });
    try {
      const ticket = await ticketService.getById(id);
      set({ currentTicket: ticket, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      toast.error('Erro ao carregar chamado');
    }
  },

  createTicket: async (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => {
    set({ isLoading: true });
    try {
      const newTicket = await ticketService.create(ticket);
      set((state) => ({
        tickets: [newTicket, ...state.tickets],
        isLoading: false,
      }));
      toast.success('Chamado criado com sucesso!');
    } catch (error: any) {
      set({ isLoading: false });
      toast.error('Erro ao criar chamado');
      throw error;
    }
  },

  updateTicket: async (id: string, updates: Partial<Ticket>) => {
    set({ isLoading: true });
    try {
      const updatedTicket = await ticketService.update(id, updates);
      set((state) => ({
        tickets: state.tickets.map((t) => (t.id === id ? updatedTicket : t)),
        currentTicket: state.currentTicket?.id === id ? updatedTicket : state.currentTicket,
        isLoading: false,
      }));
      toast.success('Chamado atualizado com sucesso!');
    } catch (error: any) {
      set({ isLoading: false });
      toast.error('Erro ao atualizar chamado');
      throw error;
    }
  },

  fetchStats: async () => {
    // Estatísticas são calculadas no componente baseado nos tickets
    // Mantido para compatibilidade, mas não é mais usado
  },

  addMessageToTicket: async (ticketId: string, content: string, author: string, role: 'User' | 'Support') => {
    try {
      await messageService.create({
        ticketId,
        content,
        author,
        role,
      });

      // Atualizar status automaticamente baseado na regra de negócio
      const ticket = get().tickets.find((t) => t.id === ticketId) || get().currentTicket;
      if (ticket && ticket.status !== 'Closed') {
        const newStatus = role === 'Support' ? 'InProgress' : 'WaitingUser';
        await get().updateTicket(ticketId, { status: newStatus });
      }

      // Recarregar o ticket atualizado
      await get().fetchTicketById(ticketId);
      toast.success('Mensagem enviada com sucesso!');
    } catch (error: any) {
      toast.error('Erro ao enviar mensagem');
      throw error;
    }
  },
}));

