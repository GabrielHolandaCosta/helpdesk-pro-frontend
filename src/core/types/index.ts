export type TicketCategory = 'Bug' | 'Feature' | 'Billing' | 'Support';
export type TicketPriority = 'Low' | 'Medium' | 'High';
export type TicketStatus = 'Open' | 'InProgress' | 'WaitingUser' | 'Closed';
export type UserRole = 'User' | 'Support';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface Message {
  id: string;
  ticketId: string;
  author: string;
  role: UserRole;
  content: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  closed: number;
}
