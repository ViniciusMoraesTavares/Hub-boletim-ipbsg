import React from 'react';
import { Building2, Users, Heart } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { church, infoCards, specialMoments } from '../data/church';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';

const cardIcons = [Building2, Users, Heart];

const IgrejaPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="A igreja"
        title="Conheça nossa igreja"
        description="Uma igreja reformada, bíblica e acolhedora, servindo a Cristo e à cidade desde 1989."
      />

      {/* Informações */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-3">
            {infoCards.map((card, index) => {
              const Icon = cardIcons[index];
              return (
                <Reveal key={card.title} delay={index * 70}>
                  <article className="surface-muted group h-full p-8 transition-all duration-300 hover:bg-white hover:shadow-card">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-soft transition-colors duration-300 group-hover:bg-brand-800">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h2 className="mt-6 font-display text-xl font-semibold text-brand-900">
                      {card.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Momentos + Instagram */}
      <section className="section bg-brand-50">
        <div className="container-page">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Galeria"
                  title="Momentos especiais"
                  description="Registros da vida e da comunhão da nossa comunidade."
                />
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {specialMoments.map((image, index) => (
                    <div
                      key={image}
                      className="group aspect-square overflow-hidden rounded-2xl shadow-soft ring-1 ring-brand-100"
                    >
                      <img
                        src={image}
                        alt={`Momento especial ${index + 1}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card overflow-hidden p-4 sm:p-6">
                <div className="overflow-hidden rounded-2xl ring-1 ring-brand-100">
                  <iframe
                    src={church.instagramEmbed}
                    className="h-[600px] w-full border-0"
                    title="Instagram Profile - @ipb.sg"
                  />
                </div>
                <p className="mt-4 text-center text-sm text-slate-500">
                  Siga @ipb.sg no Instagram
                </p>
                <div className="mt-4 flex justify-center">
                  <a
                    href={church.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <FaInstagram className="h-4 w-4 text-pink-600" aria-hidden="true" />
                    Seguir no Instagram
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default IgrejaPage;
