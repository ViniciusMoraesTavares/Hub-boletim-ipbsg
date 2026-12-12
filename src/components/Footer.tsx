import React from 'react';
import { FaPhone, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FiMapPin, FiClock } from 'react-icons/fi';

const Footer: React.FC = () => {
  const contactInfo = [
    {
      icon: FaWhatsapp,
      label: 'WhatsApp',
      value: '(19) 91000-4906',
      link: 'https://wa.me/5519910004906'
    },
    {
      icon: FaInstagram,
      label: 'Instagram',
      value: '@ipb.sg',
      link: 'https://www.instagram.com/ipb.sg/?hl=pt-br'
    }
  ];


  const scheduleInfo = [
    { day: 'Domingo', times: ['09h00 - Escola Dominical', '19h00 - Culto Vespertino'] },
    { day: 'Segunda', times: ['19h30 - Reunião nos Lares'] },
    { day: 'Quarta', times: ['19h30 - Estudo Bíblico'] },
  ];


  return (
    <footer id="contato" className="scroll-mt-24 bg-brand-950 text-white">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo e Informações da Igreja */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                <img
                  src="/images/ipbsg_ico.png"
                  alt="Logo IPB"
                  className="h-8 w-8 object-contain"
                />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">Igreja Presbiteriana</h3>
                <p className="text-sm text-brand-200">de Santa Gertrudes</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-brand-100/80">
              Uma igreja reformada, bíblica e acolhedora, servindo a Cristo e à cidade desde 1989.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h4 className="flex items-center text-base font-semibold text-white">
              <FaPhone size={16} className="mr-2 text-brand-300" aria-hidden="true" />
              Contato
            </h4>
            <div className="mt-5 space-y-3">
              {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <div key={index}>
                    <a
                      href={contact.link}
                      className="inline-flex items-center gap-2 text-sm text-brand-100/80 transition-colors duration-200 hover:text-white"
                    >
                      <IconComponent size={15} aria-hidden="true" />
                      <span>{contact.value}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Endereço */}
          <div>
            <h4 className="flex items-center text-base font-semibold text-white">
              <FiMapPin size={16} className="mr-2 text-brand-300" aria-hidden="true" />
              Localização
            </h4>
            <div className="mt-5 space-y-1.5 text-sm leading-relaxed text-brand-100/80">
              <p>R. Ver. Gregório Aparecido Swenson, 245</p>
              <p>Jardim Luciana</p>
              <p>CEP: 13513-162</p>
              <p>Santa Gertrudes - SP</p>
              <p>CNPJ: 00.452.788/0001-77</p>
            </div>
          </div>

          {/* Horários de Culto */}
          <div>
            <h4 className="flex items-center text-base font-semibold text-white">
              <FiClock size={16} className="mr-2 text-brand-300" aria-hidden="true" />
              Programação
            </h4>
            <div className="mt-5 space-y-3">
              {scheduleInfo.map((schedule, index) => (
                <div key={index} className="text-sm text-brand-100/80">
                  <span className="font-semibold text-white">{schedule.day}:</span>
                  <br />
                  {schedule.times.map((time, i) => (
                    <div key={i}>{time}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-sm text-brand-100/70">
              © {new Date().getFullYear()} Igreja Presbiteriana de Santa Gertrudes
            </p>
            <p className="mt-1 text-xs text-brand-200/60">
              Desenvolvido com ♥ para a glória de Deus
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
