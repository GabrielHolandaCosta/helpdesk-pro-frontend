import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { CreateTicketPage } from '../pages/CreateTicketPage';
import { useAuthStore } from '@/store/authStore';
import { useTicketStore } from '@/store/ticketStore';

vi.mock('@/store/authStore');
vi.mock('@/store/ticketStore');
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('CreateTicketPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render create ticket form', () => {
    (useAuthStore as any).mockReturnValue({
      user: { id: '1', name: 'Test User', role: 'User' },
    });

    (useTicketStore as any).mockReturnValue({
      createTicket: vi.fn(),
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <CreateTicketPage />
      </BrowserRouter>
    );

    expect(screen.getByText('Criar Novo Chamado')).toBeInTheDocument();
    expect(screen.getByLabelText(/título/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/descrição/i)).toBeInTheDocument();
  });

  it('should validate required fields', async () => {
    const user = userEvent.setup();
    
    (useAuthStore as any).mockReturnValue({
      user: { id: '1', name: 'Test User', role: 'User' },
    });

    (useTicketStore as any).mockReturnValue({
      createTicket: vi.fn(),
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <CreateTicketPage />
      </BrowserRouter>
    );

    const submitButton = screen.getByText('Criar Chamado');
    await user.click(submitButton);

    // Deve mostrar erros de validação
    expect(screen.getByText(/título é obrigatório/i)).toBeInTheDocument();
  });
});

