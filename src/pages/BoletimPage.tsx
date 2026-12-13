import React from 'react';
import { ArrowUpRight, ArrowRight, FileText, BookOpen, CalendarDays } from 'lucide-react';
import { Link } from '../router/Router';
import { currentBulletin, recentBulletins, pastoral } from '../data/bulletins';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import EditionCard from '../components/EditionCard';
import Reveal from '../components/Reveal';

const highlights = [
  'Pastoral da semana',
  'Quiz bíblico',
  'Programação da igreja',
  'Sociedades e ministérios',
];

const BoletimPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Boletim da semana"
        title={currentBulletin.title}
        description="O boletim mais recente da igreja, pronto para leitura. Abra o PDF para acompanhar a pastoral, os avisos e a programação completa."
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="chip border-white/20 bg-white/10 !text-brand-100">
            Edição {currentBulletin.version}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-100/85">
            <CalendarDays size={16} aria-hidden="true" />
            {currentBulletin.date}
          </span>
        </div>
      </PageHero>

      {/* Destaque da edição */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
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
            </Reveal>

            <Reveal delay={80}>
              <span className="eyebrow">
                <span aria-hidden="true" className="h-px w-6 bg-brand-300" />
                Edição {currentBulletin.version} · {currentBulletin.date}
              </span>
              <h2 className="title-lg mt-4">{currentBulletin.title}</h2>
              <p className="lead mt-4">
                Pastoral desta semana escrita por {pastoral.author}. Abra o PDF para ler o conteúdo
                completo do boletim.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-2xl bg-brand-50 px-4 py-3">
                    <FileText size={18} className="shrink-0 text-brand-600" aria-hidden="true" />
                    <span className="text-sm font-medium text-brand-900">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <a
                  href={currentBulletin.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lg btn-primary"
                >
                  <ArrowUpRight size={20} aria-hidden="true" />
                  Abrir PDF do Boletim
                </a>
                <Link to="/pastorais" className="btn btn-lg btn-secondary">
                  <BookOpen size={20} aria-hidden="true" />
                  Ler a pastoral
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Edições anteriores */}
      <section className="section bg-brand-50">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Logo depois"
                title="Outras edições para revisitar"
                description="Continue a leitura pelas semanas anteriores do boletim."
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
    </>
  );
};

export default BoletimPage;
