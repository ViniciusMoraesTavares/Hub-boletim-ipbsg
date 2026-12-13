import React from 'react';
import { Home, ArrowLeft } from 'lucide-react';
import { Link } from '../router/Router';

const NotFoundPage: React.FC = () => {
  return (
    <section className="flex min-h-[70vh] items-center bg-brand-50 pt-28 md:pt-32">
      <div className="container-page">
        <div className="mx-auto max-w-lg text-center">
          <span className="font-display text-7xl font-semibold text-brand-200">404</span>
          <h1 className="title-md mt-6">Página não encontrada</h1>
          <p className="lead mt-4">
            O conteúdo que você procura pode ter sido movido. Volte ao início para continuar
            navegando pelo boletim.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/" className="btn btn-lg btn-primary">
              <Home size={18} aria-hidden="true" />
              Voltar ao início
            </Link>
            <Link to="/boletim" className="btn btn-lg btn-secondary">
              <ArrowLeft size={18} aria-hidden="true" />
              Ver o boletim
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
