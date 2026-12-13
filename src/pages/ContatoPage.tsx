import React from 'react';
import { FiMapPin, FiClock, FiExternalLink } from 'react-icons/fi';
import { church, contactInfo, addressLines, scheduleInfo, mapsUrl } from '../data/church';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const ContatoPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Fale com a igreja"
        description="Estamos à disposição para receber você. Confira nossos canais de contato, endereço e programação de cultos."
      />

      <section className="section bg-white">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Contato */}
            <Reveal>
              <div className="card h-full p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-brand-900">
                  Canais de contato
                </h2>
                <div className="mt-6 space-y-3">
                  {contactInfo.map((contact) => {
                    const Icon = contact.icon;
                    return (
                      <a
                        key={contact.label}
                        href={contact.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50/60 px-4 py-3.5 transition-colors hover:border-brand-200 hover:bg-white"
                      >
                        <Icon size={18} className="text-brand-700" aria-hidden="true" />
                        <span className="flex-1">
                          <span className="block text-xs uppercase tracking-wide text-slate-400">
                            {contact.label}
                          </span>
                          <span className="block font-medium text-brand-900">{contact.value}</span>
                        </span>
                        <FiExternalLink size={16} className="text-brand-400" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Localização */}
            <Reveal delay={80}>
              <div className="card h-full p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-brand-900">
                  <FiMapPin size={20} className="text-brand-600" aria-hidden="true" />
                  Localização
                </h2>
                <div className="mt-6 space-y-1 text-sm leading-relaxed text-slate-600">
                  {addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary mt-6"
                >
                  <FiMapPin size={16} aria-hidden="true" />
                  Ver no mapa
                </a>
              </div>
            </Reveal>

            {/* Programação */}
            <Reveal delay={160}>
              <div className="card h-full p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-brand-900">
                  <FiClock size={20} className="text-brand-600" aria-hidden="true" />
                  Programação
                </h2>
                <div className="mt-6 space-y-5">
                  {scheduleInfo.map((schedule) => (
                    <div key={schedule.day}>
                      <p className="font-semibold text-brand-900">{schedule.day}</p>
                      <ul className="mt-1 space-y-0.5 text-sm text-slate-600">
                        {schedule.times.map((time) => (
                          <li key={time}>{time}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Instagram */}
          <Reveal>
            <div className="mt-14 flex flex-col items-center gap-5 rounded-[2rem] bg-brand-50 px-8 py-12 text-center">
              <h2 className="title-md">Acompanhe o dia a dia da igreja</h2>
              <p className="max-w-xl text-slate-600">
                Siga {church.instagramHandle} para ver os registros dos cultos, eventos e momentos da
                nossa comunidade.
              </p>
              <a
                href={church.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lg btn-primary"
              >
                Seguir {church.instagramHandle}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default ContatoPage;
