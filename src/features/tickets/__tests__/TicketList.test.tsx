import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { TicketListPage } from '../pages/TicketListPage';
import { useAuthStore } from '@/store/authStore';
import { useTicketStore } from '@/store/ticketStore';

vi.mock('@/store/authStore');
vi.mock('@/store/ticketStore');

describe('TicketListPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render ticket list', () => {
    const mockTickets = [
      {
        id: '1',
        title: 'Test Ticket',
        description: 'Test Description',
        category: 'Bug' as const,
        priority: 'High' as const,
        status: 'Open' as const,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        createdBy: '1',
      },
    ];

    (useAuthStore as any).mockReturnValue({
      user: { id: '1', name: 'Test User', role: 'User' },
      isSupport: () => false,
    });

    (useTicketStore as any).mockReturnValue({
      tickets: mockTickets,
      fetchTickets: vi.fn(),
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <TicketListPage />
      </BrowserRouter>
    );

    expect(screen.getByText('Chamados')).toBeInTheDocument();
    expect(screen.getByText('Test Ticket')).toBeInTheDocument();
  });
});

