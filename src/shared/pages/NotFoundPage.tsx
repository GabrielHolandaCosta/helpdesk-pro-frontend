import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/constants';
import { Button } from '@/shared/components/Button';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-900">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mt-4">Página não encontrada</h2>
        <p className="text-gray-500 mt-2">A página que você está procurando não existe.</p>
        <div className="mt-6">
          <Link to={ROUTES.DASHBOARD}>
            <Button>Voltar para o Dashboard</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

