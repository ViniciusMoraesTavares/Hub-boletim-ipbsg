import React, { useState } from 'react';
import Header from '../components/Header';
import BulletinSection from '../components/BulletinSection';
import InfoSection from '../components/InfoSection';
import SocietySlider from '../components/SocietySlider';
import QuizSection from '../components/QuizSection';
import Footer from '../components/Footer';
import { quizQuestions } from '../data/quizQuestions';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { currentBulletin } from '../data/bulletins';

const Home: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Hero Principal */}
      <section
        id="home"
        className="relative scroll-mt-24 overflow-hidden rounded-b-[2.5rem] bg-brand-900 pt-24 md:pt-32"
      >
        {/* Fundo decorativo */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-4 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl" />
          <div className="absolute -right-16 top-1/3 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,0.12),transparent_60%)]" />
        </div>

        <div className="container-page relative z-10 pb-16 md:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="animate-fade-up font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
              Boletim Semanal <br />
              <span className="text-brand-200">IPB Santa Gertrudes</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-brand-100/90 sm:text-lg">
              Bem-vindo(a) ao boletim digital da IPB de Santa Gertrudes! Aqui você encontra a pastoral da semana, informações sobre a igreja, fotos, novidades e a programação completa.
              Participe do quiz bíblico e interaja com a Palavra de Deus!
            </p>

            <div className="mt-9 flex animate-fade-up flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <button
                onClick={() => document.getElementById('boletim')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-lg btn-light"
              >
                Pastoral Semanal
              </button>
              <button
                onClick={() => document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-lg btn-on-dark"
              >
                Quiz Bíblico
              </button>
            </div>
          </div>

          {/* Indicador de rolagem */}
          <div className="mt-12 flex animate-fade-up flex-col items-center gap-1">
            <span className="text-sm font-medium text-brand-100">Ver Boletim da semana</span>
            <ChevronDown size={20} className="animate-float text-brand-200" aria-hidden="true" />
          </div>

          {/* Destaque do Boletim */}
          <div className="mt-10 md:mt-14">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-glow backdrop-blur-sm md:p-12">
              <div className="grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
                <div className="text-center md:text-left">
                  <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
                    Boletim da Semana
                  </h2>
                  <p className="mt-3 text-base font-medium text-brand-100 md:text-lg">
                    {currentBulletin.title} - {currentBulletin.date}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/75 md:text-base">
                    Veja o boletim completo com a pastoral, avisos e programação semanal. Participe da vida da igreja e acompanhe tudo que acontece na nossa comunidade.
                  </p>
                  {currentBulletin.pdf ? (
                    <a
                      href={currentBulletin.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-lg btn-light mt-8 w-full sm:w-auto"
                    >
                      <ArrowRight size={20} aria-hidden="true" />
                      Abrir Boletim
                    </a>
                  ) : (
                    <span className="mt-8 inline-flex items-center justify-center rounded-full bg-white/15 px-7 py-3.5 text-base font-semibold text-white/80">
                      Boletim indisponível
                    </span>
                  )}
                </div>

                <div className="group relative mx-auto w-full max-w-xs">
                  {currentBulletin.pdf ? (
                    <a
                      href={currentBulletin.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block aspect-[3/4] w-full"
                    >
                      <img
                        src="/images/capa_pastoral.png"
                        alt="Capa do boletim"
                        className="h-full w-full rounded-3xl object-cover shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)' }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-3xl bg-brand-950/70 text-center text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)' }}
                      >
                        <ArrowRight size={22} aria-hidden="true" />
                        Clique para <br />
                        abrir Boletim
                      </span>
                    </a>
                  ) : (
                    <div className="relative block aspect-[3/4] w-full">
                      <img
                        src="/images/capa_pastoral.png"
                        alt="Capa do boletim"
                        className="h-full w-full rounded-3xl object-cover shadow-2xl"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)' }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BulletinSection />
      <InfoSection />
      <SocietySlider />
      <QuizSection questions={quizQuestions} />
      <Footer />
    </div>
  );
};

export default Home;
