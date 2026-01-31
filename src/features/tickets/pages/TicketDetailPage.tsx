import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useTicketStore } from '@/store/ticketStore';
import { messageService } from '@/shared/api';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { Textarea } from '@/shared/components/Textarea';
import { Select } from '@/shared/components/Select';
import { Loading } from '@/shared/components/Loading';
import { TICKET_STATUSES, TICKET_PRIORITIES, ROUTES } from '@/core/constants';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Message, TicketStatus, TicketPriority } from '@/core/types';

export const TicketDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isSupport } = useAuthStore();
  const { currentTicket, fetchTicketById, updateTicket, addMessageToTicket, isLoading } = useTicketStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageContent, setMessageContent] = useState('');
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTicketById(id);
      loadMessages();
    }
  }, [id, fetchTicketById]);

  const loadMessages = async () => {
    if (!id) return;
    setIsLoadingMessages(true);
    try {
      const msgs = await messageService.getByTicketId(id);
      setMessages(msgs.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()));
    } catch (error) {
      console.error('Erro ao carregar mensagens:', error);
    } finally {
      setIsLoadingMessages(false);
    }
  };

  const handleSendMessage = async () => {
    if (!id || !messageContent.trim() || !user) return;
    if (currentTicket?.status === 'Closed') {
      alert('Não é possível enviar mensagens em chamados fechados');
      return;
    }

    try {
      await addMessageToTicket(id, messageContent, user.name, user.role);
      setMessageContent('');
      await loadMessages();
    } catch (error) {
      // Error já é tratado no store
    }
  };

  const handleStatusChange = async (newStatus: TicketStatus) => {
    if (!id) return;
    try {
      await updateTicket(id, { status: newStatus });
    } catch (error) {
      // Error já é tratado no store
    }
  };

  const handlePriorityChange = async (newPriority: TicketPriority) => {
    if (!id) return;
    try {
      await updateTicket(id, { priority: newPriority });
    } catch (error) {
      // Error já é tratado no store
    }
  };

  const handleCloseTicket = async () => {
    if (!id) return;
    if (window.confirm('Tem certeza que deseja fechar este chamado?')) {
      try {
        await updateTicket(id, { status: 'Closed' });
      } catch (error) {
        // Error já é tratado no store
      }
    }
  };

  if (isLoading || !currentTicket) {
    return <Loading />;
  }

  // Verificar se o usuário tem permissão para ver este ticket
  if (!isSupport() && currentTicket.createdBy !== user?.id) {
    navigate(ROUTES.FORBIDDEN);
    return null;
  }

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

  const canSendMessage = currentTicket.status !== 'Closed';

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <Button variant="outline" onClick={() => navigate(ROUTES.TICKETS)}>
          ← Voltar
        </Button>
      </div>

      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{currentTicket.title}</h1>
            <p className="mt-2 text-sm text-gray-600">
              Criado em {format(new Date(currentTicket.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
            </p>
          </div>
          <div className="flex space-x-2">
            <Badge variant={getStatusBadge(currentTicket.status)}>
              {TICKET_STATUSES.find((s) => s.value === currentTicket.status)?.label}
            </Badge>
            <Badge variant={getPriorityBadge(currentTicket.priority)}>
              {TICKET_PRIORITIES.find((p) => p.value === currentTicket.priority)?.label}
            </Badge>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Categoria</h3>
          <p className="text-sm text-gray-900">{currentTicket.category}</p>
        </div>

        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Descrição</h3>
          <p className="text-sm text-gray-900 whitespace-pre-wrap">{currentTicket.description}</p>
        </div>

        {isSupport() && (
          <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Status"
                value={currentTicket.status}
                onChange={(e) => handleStatusChange(e.target.value as TicketStatus)}
                options={TICKET_STATUSES.map((s) => ({ value: s.value, label: s.label }))}
              />
              <Select
                label="Prioridade"
                value={currentTicket.priority}
                onChange={(e) => handlePriorityChange(e.target.value as TicketPriority)}
                options={TICKET_PRIORITIES.map((p) => ({ value: p.value, label: p.label }))}
              />
            </div>
            {currentTicket.status !== 'Closed' && (
              <Button variant="danger" onClick={handleCloseTicket}>
                Fechar Chamado
              </Button>
            )}
          </div>
        )}

        {!isSupport() && currentTicket.status !== 'Closed' && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <Button variant="danger" onClick={handleCloseTicket}>
              Fechar Chamado
            </Button>
          </div>
        )}
      </div>

      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Histórico de Mensagens</h2>
        
        {isLoadingMessages ? (
          <div className="text-center py-4">Carregando mensagens...</div>
        ) : messages.length === 0 ? (
          <div className="text-center py-4 text-gray-500">Nenhuma mensagem ainda</div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`p-4 rounded-lg ${
                  message.role === 'Support' ? 'bg-blue-50' : 'bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-medium text-sm text-gray-900">{message.author}</span>
                    <span className="ml-2 text-xs text-gray-500">({message.role})</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {format(new Date(message.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                  </span>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{message.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {canSendMessage && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Enviar Mensagem</h2>
          <div className="space-y-4">
            <Textarea
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              placeholder="Digite sua mensagem..."
              rows={4}
            />
            <Button onClick={handleSendMessage} disabled={!messageContent.trim()}>
              Enviar Mensagem
            </Button>
          </div>
        </div>
      )}

      {!canSendMessage && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            Este chamado está fechado. Não é possível enviar novas mensagens.
          </p>
        </div>
      )}
    </div>
  );
};

