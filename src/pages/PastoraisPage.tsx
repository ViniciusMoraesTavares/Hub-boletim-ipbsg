import React from 'react';
import { ArrowUpRight, FileText, Cloud, BookOpen } from 'lucide-react';
import { FaCloudUploadAlt } from 'react-icons/fa';
import { Link } from '../router/Router';
import { currentBulletin, previousBulletins, pastoral } from '../data/bulletins';
import { church } from '../data/church';
import PageHero from '../components/PageHero';
import PastoralReader from '../components/PastoralReader';
import Reveal from '../components/Reveal';

const PastoraisPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Pastoral da semana"
        title={pastoral.title}
        description={`Mensagem escrita por ${pastoral.author} para a edição ${currentBulletin.version} do boletim.`}
      />

      <section className="section bg-white">
        <div className="container-page">
          <div className="grid gap-14 lg:grid-cols-[1.6fr_0.9fr] lg:gap-16">
            {/* Corpo da pastoral */}
            <Reveal>
              <article className="mx-auto max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">
                  {pastoral.author}
                </p>
                <div className="mt-4 rule" />
                <PastoralReader
                  title={pastoral.title}
                  author={pastoral.author}
                  paragraphs={pastoral.paragraphs}
                  hideHeader
                  className="mt-10"
                />
              </article>
            </Reveal>

            {/* Coluna lateral */}
            <Reveal delay={80}>
              <aside className="lg:sticky lg:top-28">
                <div className="card p-7">
                  <span className="eyebrow">
                    <span aria-hidden="true" className="h-px w-6 bg-brand-300" />
                    Edição atual
                  </span>
                  <p className="mt-4 font-display text-xl font-semibold text-brand-900">
                    {currentBulletin.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Edição {currentBulletin.version} · {currentBulletin.date}
                  </p>
                  <a
                    href={currentBulletin.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-6 w-full"
                  >
                    <ArrowUpRight size={18} aria-hidden="true" />
                    Abrir o boletim desta edição
                  </a>
                </div>

                <div className="card mt-6 p-7">
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-brand-900">
                    <BookOpen size={18} className="text-brand-600" aria-hidden="true" />
                    Pastorais anteriores
                  </h3>
                  <ul className="mt-5 space-y-2">
                    {previousBulletins.map((bulletin) => (
                      <li key={bulletin.version}>
                        <a
                          href={bulletin.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-brand-50"
                        >
                          <FileText
                            size={18}
                            className="shrink-0 text-brand-500"
                            aria-hidden="true"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-brand-900">
                              {bulletin.version} · {bulletin.title}
                            </span>
                            <span className="block text-xs text-slate-500">{bulletin.date}</span>
                          </span>
                          <ArrowUpRight
                            size={16}
                            className="shrink-0 text-brand-300 transition-colors group-hover:text-brand-700"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-brand-100 pt-6">
                    <p className="text-sm leading-relaxed text-slate-600">
                      Todos os boletins digitais estão organizados no Drive para consulta a qualquer
                      momento.
                    </p>
                    <a
                      href={church.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary mt-4 w-full"
                    >
                      <FaCloudUploadAlt size={16} aria-hidden="true" />
                      Acessar Drive
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 rounded-2xl bg-brand-50 px-4 py-3 text-sm text-slate-600">
                  <Cloud size={16} className="text-brand-500" aria-hidden="true" />
                  Leitura confortável também no celular.
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Quiz */}
      <section className="section-tight bg-brand-50">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-center gap-5 text-center">
              <h2 className="title-md">Aprofunde o estudo desta pastoral</h2>
              <p className="max-w-xl text-slate-600">
                Depois da leitura, teste sua compreensão com o quiz bíblico da semana.
              </p>
              <Link to="/quiz" className="btn btn-lg btn-primary">
                Ir para o Quiz
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default PastoraisPage;
