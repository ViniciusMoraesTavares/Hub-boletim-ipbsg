import React from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Cabeçalho institucional reutilizável para as páginas internas.
 * Mantém o topo consistente logo abaixo do cabeçalho fixo.
 */
const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  description,
  children,
  className = '',
}) => {
  return (
    <section className={`relative overflow-hidden bg-brand-900 pt-28 md:pt-36 ${className}`}>
      {/* Fundo decorativo discreto */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute -right-20 top-8 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,0.10),transparent_60%)]" />
      </div>

      <div className="container-page relative z-10 pb-16 md:pb-20">
        <div className="max-w-3xl">
          <span className="eyebrow-on-dark">
            <span aria-hidden="true" className="h-px w-6 bg-brand-300/70" />
            {eyebrow}
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-100/85 sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
