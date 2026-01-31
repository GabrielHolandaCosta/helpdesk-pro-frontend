import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useTicketStore } from '@/store/ticketStore';
import { Input } from '@/shared/components/Input';
import { Textarea } from '@/shared/components/Textarea';
import { Select } from '@/shared/components/Select';
import { Button } from '@/shared/components/Button';
import { TICKET_CATEGORIES, TICKET_PRIORITIES, ROUTES } from '@/core/constants';
import type { TicketCategory, TicketPriority } from '@/core/types';

export const CreateTicketPage = () => {
  const { user } = useAuthStore();
  const { createTicket, isLoading } = useTicketStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Bug' as TicketCategory,
    priority: 'Medium' as TicketPriority,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Título é obrigatório';
    } else if (formData.title.length < 5) {
      newErrors.title = 'Título deve ter no mínimo 5 caracteres';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Título deve ter no máximo 100 caracteres';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Descrição é obrigatória';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Descrição deve ter no mínimo 10 caracteres';
    } else if (formData.description.length > 1000) {
      newErrors.description = 'Descrição deve ter no máximo 1000 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    if (!user) {
      return;
    }

    try {
      await createTicket({
        ...formData,
        status: 'Open',
        createdBy: user.id,
      });
      navigate(ROUTES.TICKETS);
    } catch (error) {
      // Error já é tratado no store
    }
  };

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Criar Novo Chamado</h1>
        <p className="mt-1 text-sm text-gray-600">
          Preencha os dados abaixo para abrir um novo chamado
        </p>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Título"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            error={errors.title}
            placeholder="Descreva brevemente o problema"
            maxLength={100}
          />

          <Textarea
            label="Descrição"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            error={errors.description}
            placeholder="Descreva detalhadamente o problema ou solicitação"
            rows={6}
            maxLength={1000}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Categoria"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as TicketCategory })}
              options={TICKET_CATEGORIES}
            />

            <Select
              label="Prioridade"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as TicketPriority })}
              options={TICKET_PRIORITIES}
            />
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(ROUTES.TICKETS)}
            >
              Cancelar
            </Button>
            <Button type="submit" isLoading={isLoading}>
              Criar Chamado
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

