import React from 'react';
import { FileText, ArrowRight } from 'lucide-react';
import { FaCloudUploadAlt } from 'react-icons/fa';
import { pastoral } from '../data/pastoral';
import { currentBulletin, previousBulletins } from '../data/bulletins';

const BulletinSection: React.FC = () => {
  return (
    <section id="boletim" className="section bg-brand-50">
      <div className="container-page">
        {/* Pastoral da Semana */}
        <article className="mx-auto max-w-3xl">
          <div className="card px-7 py-10 sm:px-12 sm:py-14">
            <h2 className="text-center text-3xl font-semibold text-brand-900 sm:text-4xl">
              {pastoral.title}
            </h2>
            <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.22em] text-brand-500">
              {pastoral.author}
            </p>
            <div className="divider" />
            <div className="mt-8 space-y-5">
              {pastoral.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-justify text-[0.95rem] leading-[1.9] text-slate-700 sm:text-base"
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              {currentBulletin ? (
                <a
                  href={currentBulletin.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lg btn-primary"
                >
                  <ArrowRight size={20} aria-hidden="true" />
                  Abrir Boletim Atual ({currentBulletin.version})
                </a>
              ) : (
                <span className="inline-flex items-center justify-center rounded-full bg-slate-200 px-7 py-3.5 text-base font-semibold text-slate-500">
                  Boletim atual indisponível
                </span>
              )}
            </div>
          </div>
        </article>

        {/* Quiz */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-10 text-center shadow-card sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"
            />
            <h2 className="relative text-2xl font-semibold text-white sm:text-3xl">
              Teste sua compreensão
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-brand-100 sm:text-base">
              Após ler a pastoral, participe do quiz e veja o quanto aprendeu da mensagem desta semana.
            </p>
            <a href="#quiz" className="btn btn-lg btn-light relative mt-8">
              <ArrowRight size={20} aria-hidden="true" />
              Ir para Quiz
            </a>
          </div>
        </div>

        {/* Boletins Anteriores */}
        <div className="mx-auto mt-20 max-w-6xl">
          <h2 className="text-center text-3xl font-semibold text-brand-900 sm:text-4xl">
            Boletins Anteriores
          </h2>
          <div className="divider" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {previousBulletins.map((b) => (
              <article
                key={b.version}
                className="card flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <FileText size={22} aria-hidden="true" />
                </span>
                <h4 className="mt-5 text-lg font-semibold text-brand-900">
                  {b.version} - {b.title}
                </h4>
                <p className="mt-2 flex-1 text-sm text-slate-500">
                  Clique para abrir o PDF do boletim.
                </p>
                <a
                  href={b.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-6 w-full"
                >
                  Abrir
                </a>
              </article>
            ))}
          </div>

          {/* Todos os Boletins Digitais */}
          <div className="mx-auto mt-14 max-w-3xl">
            <div className="card bg-gradient-to-br from-brand-50 to-white px-8 py-10 text-center sm:px-12">
              <h3 className="text-2xl font-semibold text-brand-900">Todos os Boletins Digitais</h3>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Quer revisitar as mensagens das pastorais anteriores? Todos os boletins digitais estão organizados no Drive para você acessar a qualquer momento e conferir todo o conteúdo dos boletins anteriores.
              </p>
              <a
                href="https://drive.google.com/drive/folders/1vgZMeqAMgOh8gdf_1yVfn--7Y-XlmN1J?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lg btn-primary mt-8"
              >
                <FaCloudUploadAlt size={18} aria-hidden="true" />
                Acessar Drive – Boletins Digitais
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BulletinSection;
