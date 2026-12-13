import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { FaCloudUploadAlt } from 'react-icons/fa';
import { bulletins } from '../data/bulletins';
import { church } from '../data/church';
import PageHero from '../components/PageHero';
import EditionCard from '../components/EditionCard';
import Reveal from '../components/Reveal';

const ArquivoPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return bulletins;
    return bulletins.filter((bulletin) =>
      [bulletin.title, bulletin.version, bulletin.date]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }, [query]);

  return (
    <>
      <PageHero
        eyebrow="Arquivo"
        title="Biblioteca de boletins"
        description="Todas as edições digitais disponíveis, organizadas para você revisitar as mensagens de cada semana."
      />

      <section className="section bg-white">
        <div className="container-page">
          {/* Busca */}
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-md">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar por título, número ou data..."
                  aria-label="Buscar boletins"
                  className="w-full rounded-full border border-brand-100 bg-white py-3 pl-11 pr-11 text-sm text-slate-700 shadow-soft outline-none transition-colors placeholder:text-slate-400 focus:border-brand-300"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    aria-label="Limpar busca"
                    className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-slate-400 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="text-sm text-slate-500">
                {filtered.length}{' '}
                {filtered.length === 1 ? 'edição encontrada' : 'edições encontradas'}
              </p>
            </div>
          </Reveal>

          {/* Grade */}
          {filtered.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((bulletin, index) => (
                <Reveal key={bulletin.version} delay={index * 60}>
                  <EditionCard
                    bulletin={bulletin}
                    current={bulletin.version === bulletins[0].version}
                    className="h-full"
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-16 rounded-3xl border border-dashed border-brand-200 bg-brand-50/50 p-12 text-center">
              <p className="font-display text-xl font-semibold text-brand-900">
                Nenhuma edição encontrada
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Tente buscar por outro título, número da edição ou data.
              </p>
            </div>
          )}

          {/* Drive */}
          <Reveal>
            <div className="mx-auto mt-16 max-w-3xl">
              <div className="card bg-gradient-to-br from-brand-50 to-white px-8 py-10 text-center sm:px-12">
                <h3 className="title-md">Todos os Boletins Digitais</h3>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  Quer revisitar as mensagens das pastorais anteriores? Todos os boletins digitais
                  estão organizados no Drive para você acessar a qualquer momento e conferir todo o
                  conteúdo dos boletins anteriores.
                </p>
                <a
                  href={church.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lg btn-primary mt-8"
                >
                  <FaCloudUploadAlt size={18} aria-hidden="true" />
                  Acessar Drive – Boletins Digitais
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default ArquivoPage;
