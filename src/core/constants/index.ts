import type { TicketCategory, TicketPriority, TicketStatus } from '@/core/types';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  TICKETS: '/tickets',
  TICKET_DETAIL: '/tickets/:id',
  CREATE_TICKET: '/tickets/new',
  NOT_FOUND: '/404',
  FORBIDDEN: '/403',
} as const;

export const TICKET_CATEGORIES: Array<{ value: TicketCategory; label: string }> = [
  { value: 'Bug', label: 'Bug' },
  { value: 'Feature', label: 'Feature' },
  { value: 'Billing', label: 'Billing' },
  { value: 'Support', label: 'Support' },
];

export const TICKET_PRIORITIES: Array<{ value: TicketPriority; label: string }> = [
  { value: 'Low', label: 'Baixa' },
  { value: 'Medium', label: 'Média' },
  { value: 'High', label: 'Alta' },
];

export const TICKET_STATUSES: Array<{ value: TicketStatus; label: string }> = [
  { value: 'Open', label: 'Aberto' },
  { value: 'InProgress', label: 'Em Progresso' },
  { value: 'WaitingUser', label: 'Aguardando Usuário' },
  { value: 'Closed', label: 'Fechado' },
];
