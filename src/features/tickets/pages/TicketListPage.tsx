import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useTicketStore } from '@/store/ticketStore';
import { Badge } from '@/shared/components/Badge';
import { Input } from '@/shared/components/Input';
import { Select } from '@/shared/components/Select';
import { Loading } from '@/shared/components/Loading';
import { EmptyState } from '@/shared/components/EmptyState';
import { TICKET_STATUSES, TICKET_PRIORITIES, ROUTES } from '@/core/constants';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { TicketStatus, TicketPriority } from '@/core/types';

export const TicketListPage = () => {
  const { user, isSupport } = useAuthStore();
  const { tickets, fetchTickets, isLoading } = useTicketStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<TicketPriority | 'all'>('all');

  useEffect(() => {
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredTickets = useMemo(() => {
    let filtered = tickets;

    // Filtrar por usuário (se não for Support)
    if (!isSupport()) {
      filtered = filtered.filter((ticket) => ticket.createdBy === user?.id);
    }

    // Filtrar por busca
    if (search) {
      filtered = filtered.filter(
        (ticket) =>
          ticket.title.toLowerCase().includes(search.toLowerCase()) ||
          ticket.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filtrar por status
    if (statusFilter !== 'all') {
      filtered = filtered.filter((ticket) => ticket.status === statusFilter);
    }

    // Filtrar por prioridade
    if (priorityFilter !== 'all') {
      filtered = filtered.filter((ticket) => ticket.priority === priorityFilter);
    }

    return filtered;
  }, [tickets, search, statusFilter, priorityFilter, user, isSupport]);

  const getStatusBadge = (status: TicketStatus) => {
    const variants: Record<TicketStatus, 'success' | 'warning' | 'danger' | 'info'> = {
      Open: 'info',
      InProgress: 'warning',
      WaitingUser: 'warning',
      Closed: 'success',
    };
    return variants[status];
  };

  const getPriorityBadge = (priority: TicketPriority) => {
    const variants: Record<TicketPriority, 'success' | 'warning' | 'danger'> = {
      Low: 'success',
      Medium: 'warning',
      High: 'danger',
    };
    return variants[priority];
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Chamados</h1>
        <p className="mt-1 text-sm text-gray-600">
          {isSupport() ? 'Todos os chamados do sistema' : 'Seus chamados'}
        </p>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="p-4 space-y-4 border-b border-gray-200">
          <Input
            placeholder="Buscar por título ou descrição..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as TicketStatus | 'all')}
              options={[
                { value: 'all', label: 'Todos' },
                ...TICKET_STATUSES.map((s) => ({ value: s.value, label: s.label })),
              ]}
            />
            <Select
              label="Prioridade"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as TicketPriority | 'all')}
              options={[
                { value: 'all', label: 'Todas' },
                ...TICKET_PRIORITIES.map((p) => ({ value: p.value, label: p.label })),
              ]}
            />
          </div>
        </div>

        {filteredTickets.length === 0 ? (
          <EmptyState
            title="Nenhum chamado encontrado"
            description={search || statusFilter !== 'all' || priorityFilter !== 'all' 
              ? 'Tente ajustar os filtros de busca'
              : 'Comece criando seu primeiro chamado'}
            action={
              !search && statusFilter === 'all' && priorityFilter === 'all'
                ? {
                    label: 'Criar Chamado',
                    onClick: () => window.location.href = ROUTES.CREATE_TICKET,
                  }
                : undefined
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Título
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Categoria
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Prioridade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Data
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{ticket.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{ticket.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={getPriorityBadge(ticket.priority)}>
                        {TICKET_PRIORITIES.find((p) => p.value === ticket.priority)?.label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={getStatusBadge(ticket.status)}>
                        {TICKET_STATUSES.find((s) => s.value === ticket.status)?.label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(new Date(ticket.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link
                        to={`/tickets/${ticket.id}`}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Ver detalhes
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

