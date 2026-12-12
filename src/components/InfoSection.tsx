import React from 'react';
import { Users, Heart, Church } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';

const InfoSection: React.FC = () => {
  const infoCards = [
    {
      icon: Church,
      title: 'Nossa História',
      description: 'Nossa igreja foi organizada em 1989 e, desde então, tem caminhado firmada na Palavra de Deus. Ao longo dos anos, temos buscado proclamar o Evangelho de Cristo e servir nossa cidade com fidelidade.'
    },
    {
      icon: Users,
      title: 'Nossa Comunidade',
      description: 'Somos uma igreja bíblica, reformada e acolhedora. Vivemos para a glória de Deus e cremos que o verdadeiro sentido da vida está no Deus Criador, que fez todas as coisas com propósito. Caminhamos lado a lado, sofrendo e nos alegrando juntos, fortalecidos por Cristo Jesus.'
    },
    {
      icon: Heart,
      title: 'Nossa Missão',
      description: 'Nossa missão é glorificar a Deus em tudo o que fazemos, anunciar com clareza o Evangelho de Jesus Cristo e discipular pessoas para uma vida de fé, serviço e amor. Queremos ser uma igreja que proclama a verdade, acolhe em amor e serve com compaixão.'
    }
  ];

  const placeholderImages = [
    '/images/IMG-20241218-WA0123_convert.webp',
    '/images/TEMPLO-CULTO-LOUVOR_convert.webp',
    '/images/TEMPLO-CULTO-CEIA_convert.webp',
    '/images/Un1co_convert.webp'
  ];

  return (
    <section id="info" className="section bg-white">
      <div className="container-page">
        {/* Seção de Informações */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-brand-900 sm:text-4xl">
            Conheça Nossa Igreja
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Uma igreja reformada, bíblica e acolhedora, servindo a Cristo e à cidade desde 1989.
          </p>
        </div>

        {/* Cards Informativos */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {infoCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <article
                key={index}
                className="group rounded-3xl border border-brand-100 bg-brand-50/70 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-soft transition-colors duration-300 group-hover:bg-brand-800">
                  <IconComponent size={24} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-brand-900">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.description}</p>
              </article>
            );
          })}
        </div>

        {/* Grid de Imagens e Instagram */}
        <div className="mt-20 grid items-start gap-12 lg:grid-cols-2">
          {/* Grid de Imagens */}
          <div>
            <h3 className="text-center text-2xl font-semibold text-brand-900 lg:text-left">
              Momentos Especiais
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {placeholderImages.map((image, index) => (
                <div
                  key={index}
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

          {/* Instagram Feed Widget */}
          <div className="card overflow-hidden p-4 sm:p-6">
            <div className="overflow-hidden rounded-2xl ring-1 ring-brand-100">
              <iframe
                src="https://www.instagram.com/ipb.sg/embed"
                className="h-[600px] w-full border-0"
                title="Instagram Profile - @ipb.sg"
              ></iframe>
            </div>
            <p className="mt-4 text-center text-sm text-slate-500">
              Siga @ipb.sg no Instagram
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.instagram.com/ipb.sg/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <FaInstagram className="h-4 w-4 text-pink-600" aria-hidden="true" />
            Seguir no Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
