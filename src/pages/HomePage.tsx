import React from 'react';
import { ArrowRight, ArrowUpRight, FileText, Sparkles } from 'lucide-react';
import { Link } from '../router/Router';
import { currentBulletin, recentBulletins, pastoral } from '../data/bulletins';
import { quizQuestions } from '../data/quizQuestions';
import { church } from '../data/church';
import { navItems } from '../data/nav';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import EditionCard from '../components/EditionCard';

const featuredNav = navItems.filter((item) => item.to !== '/' && item.to !== '/contato');

const HomePage: React.FC = () => {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-brand-900 pt-28 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-28 top-6 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl" />
          <div className="absolute -right-16 top-1/4 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,0.12),transparent_60%)]" />
        </div>

        <div className="container-page relative z-10 pb-20 md:pb-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Coluna editorial */}
            <div className="text-center lg:text-left">
              <span className="eyebrow-on-dark animate-fade-up">
                <span aria-hidden="true" className="h-px w-6 bg-brand-300/70" />
                Boletim Virtual Semanal
              </span>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                A Palavra que <br className="hidden sm:block" />
                <span className="text-brand-200">acompanha a sua semana.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-100/85 sm:text-lg lg:mx-0">
                Um espaço digital para ler a pastoral, abrir o boletim da semana, revisitar edições
                anteriores e aprofundar o estudo da Palavra com o quiz bíblico.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
                <a
                  href={currentBulletin.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-3 pr-5 text-left shadow-glow ring-1 ring-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-card"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-700 text-white transition-colors duration-300 group-hover:bg-brand-800">
                    <FileText size={18} aria-hidden="true" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-500">
                      {`Edição ${currentBulletin.version} · PDF`}
                    </span>
                    <span className="text-base font-semibold text-brand-800">
                      Abrir o boletim da semana
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-brand-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <Link to="/pastorais" className="btn btn-lg btn-on-dark">
                  Ler a pastoral
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </div>

              <dl className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-8 text-center lg:mx-0 lg:gap-6 lg:border-0 lg:pt-0 lg:text-left">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-brand-300">Edição</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">
                    {currentBulletin.version}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-brand-300">Data</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">
                    {currentBulletin.date}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-brand-300">Perguntas</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">
                    {quizQuestions.length}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Coluna de destaque do boletim atual */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="animate-fade-up rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-glow backdrop-blur-sm sm:p-6">
                <a
                  href={currentBulletin.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[1.5rem]"
                >
                  <img
                    src={currentBulletin.cover}
                    alt="Capa do boletim da semana"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 84%, 0 100%)' }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:bg-brand-950/70 group-hover:opacity-100"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 84%, 0 100%)' }}
                  >
                    <ArrowUpRight size={22} aria-hidden="true" />
                    Abrir o boletim
                  </span>
                </a>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="chip border-white/20 bg-white/10 !text-brand-100">
                      <Sparkles size={12} aria-hidden="true" />
                      Edição {currentBulletin.version}
                    </span>
                    <p className="mt-3 font-display text-lg font-semibold text-white">
                      {currentBulletin.title}
                    </p>
                    <p className="text-sm text-brand-200">{currentBulletin.date}</p>
                  </div>
                  <a
                    href={currentBulletin.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-light mt-1 shrink-0 !px-4 !py-2.5 text-sm"
                  >
                    Abrir PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ACESSO RÁPIDO ============ */}
      <section className="section-tight bg-white">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Explore o boletim"
              title="Tudo o que você precisa, em um só lugar"
              description="Navegue pelas seções do boletim virtual e encontre rapidamente o conteúdo que deseja."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredNav.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.to} delay={index * 60}>
                  <Link
                    to={item.to}
                    className="card-interactive group flex h-full items-center gap-4 p-5"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-700 group-hover:text-white">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold text-brand-900">{item.name}</span>
                    </span>
                    <ArrowRight
                      size={18}
                      className="text-brand-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-700"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ BOLETIM DA SEMANA (DESTAQUE) ============ */}
      <section className="section bg-brand-50">
        <div className="container-page">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Boletim da semana"
                  title={currentBulletin.title}
                  description="Veja o boletim completo com a pastoral, os avisos e toda a programação semanal da igreja."
                />
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <span className="chip">Edição {currentBulletin.version}</span>
                  <span className="text-sm font-medium text-slate-500">{currentBulletin.date}</span>
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                  <a
                    href={currentBulletin.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-lg btn-primary"
                  >
                    <ArrowUpRight size={20} aria-hidden="true" />
                    Abrir Boletim
                  </a>
                  <Link to="/pastorais" className="btn btn-lg btn-secondary">
                    Ler a pastoral
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-sm">
                <a
                  href={currentBulletin.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-[1.75rem] shadow-card"
                >
                  <img
                    src={currentBulletin.cover}
                    alt="Capa do boletim da semana"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PASTORAL (PRÉVIA) ============ */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Pastoral da semana"
                  title={pastoral.title}
                />
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
                  {pastoral.author}
                </p>
                <Link to="/pastorais" className="btn btn-lg btn-primary mt-8">
                  Ler a pastoral completa
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <article className="card p-8 sm:p-10">
                <span aria-hidden="true" className="font-display text-6xl leading-none text-brand-200">
                  &ldquo;
                </span>
                <p className="mt-2 text-lg leading-[1.9] text-slate-700 sm:text-xl">
                  {pastoral.paragraphs[0]}
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ EDIÇÕES ANTERIORES (PRÉVIA) ============ */}
      <section className="section bg-brand-50">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Arquivo"
                title="Edições anteriores"
                description="Reveja as mensagens das semanas passadas sempre que quiser."
              />
              <Link to="/arquivo" className="btn btn-secondary shrink-0">
                Ver arquivo completo
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentBulletins.map((bulletin, index) => (
              <Reveal key={bulletin.version} delay={index * 70}>
                <EditionCard bulletin={bulletin} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUIZ (CTA) ============ */}
      <section className="section-tight bg-white">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-12 text-center shadow-card sm:px-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"
              />
              <span className="eyebrow-on-dark relative justify-center">Quiz bíblico</span>
              <h2 className="relative mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                Teste sua compreensão da Palavra
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-brand-100 sm:text-base">
                Após ler a pastoral, participe do quiz e veja o quanto aprendeu da mensagem desta
                semana — são {quizQuestions.length} perguntas em dois modos de estudo.
              </p>
              <Link to="/quiz" className="btn btn-lg btn-light relative mt-8">
                <ArrowRight size={20} aria-hidden="true" />
                Ir para o Quiz
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ IGREJA (FAIXA) ============ */}
      <section className="section-tight bg-brand-50">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-center gap-6 text-center">
              <SectionHeading
                align="center"
                eyebrow="A igreja"
                title={church.fullName}
                description={church.summary}
              />
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/igreja" className="btn btn-primary">
                  Conhecer a igreja
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/contato" className="btn btn-secondary">
                  Contato e programação
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default HomePage;
