import React from 'react';
import { FaInstagram } from 'react-icons/fa';
import { societies } from '../data/societies';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const SociedadesPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Sociedades"
        title="Nossas sociedades internas"
        description="Conheça cada sociedade da nossa igreja e como participam ativamente do crescimento espiritual e comunitário."
      />

      <section className="section bg-white">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-2">
            {societies.map((society, index) => (
              <Reveal key={society.id} delay={index * 70}>
                <article className="card flex h-full flex-col p-7 sm:p-9">
                  {/* Cabeçalho */}
                  <div className="flex items-center gap-5">
                    <img
                      src={society.logo}
                      alt={society.name}
                      title={society.instagram ? 'Abrir no Instagram' : undefined}
                      onClick={() =>
                        society.instagram && window.open(society.instagram, '_blank', 'noopener')
                      }
                      className={`h-20 w-20 shrink-0 rounded-2xl object-cover shadow-soft ring-1 ring-brand-100 transition-transform duration-300 sm:h-24 sm:w-24 ${
                        society.instagram ? 'cursor-pointer hover:scale-105' : ''
                      }`}
                    />
                    <div className="min-w-0">
                      <span className="chip">{society.acronym}</span>
                      <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-brand-900 sm:text-2xl">
                        {society.name}
                      </h2>
                    </div>
                  </div>

                  {/* Descrição */}
                  <div className="mt-6 flex-1 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {society.description.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Missão */}
                  <p className="mt-6 border-l-2 border-brand-200 pl-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    <strong className="font-semibold text-brand-800">Missão:</strong>{' '}
                    {society.mission}
                  </p>

                  {/* Ação */}
                  {society.instagram && (
                    <div className="mt-7">
                      <a
                        href={society.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn rounded-full bg-pink-600 px-6 py-2.5 text-white shadow-soft hover:-translate-y-0.5 hover:bg-pink-700"
                      >
                        <FaInstagram className="mr-2" aria-hidden="true" />Instagram
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SociedadesPage;
