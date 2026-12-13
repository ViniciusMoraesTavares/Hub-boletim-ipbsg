import React from 'react';
import { Link } from '../router/Router';
import { navItems } from '../data/nav';
import {
  church,
  contactInfo,
  addressLines,
  scheduleInfo,
} from '../data/church';
import { FiMapPin, FiClock } from 'react-icons/fi';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                <img src="/images/ipbsg_ico.png" alt="Logo IPB" className="h-8 w-8 object-contain" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{church.name}</h3>
                <p className="text-sm text-brand-200">{church.city}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-100/80">{church.summary}</p>

            <a
              href={church.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet mt-6 !text-brand-200 hover:!text-white"
            >
              {church.instagramHandle}
            </a>
          </div>

          {/* Navegação */}
          <nav aria-label="Navegação do rodapé">
            <h4 className="text-base font-semibold text-white">Navegação</h4>
            <ul className="mt-5 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-brand-100/80 transition-colors duration-200 hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato e localização */}
          <div>
            <h4 className="flex items-center text-base font-semibold text-white">
              <FiMapPin size={16} className="mr-2 text-brand-300" aria-hidden="true" />
              Contato e localização
            </h4>
            <div className="mt-5 space-y-3">
              {contactInfo.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-brand-100/80 transition-colors duration-200 hover:text-white"
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{contact.value}</span>
                  </a>
                );
              })}
            </div>
            <div className="mt-5 space-y-1 text-sm leading-relaxed text-brand-100/80">
              {addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          {/* Programação */}
          <div>
            <h4 className="flex items-center text-base font-semibold text-white">
              <FiClock size={16} className="mr-2 text-brand-300" aria-hidden="true" />
              Programação
            </h4>
            <div className="mt-5 space-y-4">
              {scheduleInfo.map((schedule) => (
                <div key={schedule.day} className="text-sm text-brand-100/80">
                  <span className="font-semibold text-white">{schedule.day}</span>
                  <div className="mt-1 space-y-0.5">
                    {schedule.times.map((time) => (
                      <div key={time}>{time}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-sm text-brand-100/70">
              © {new Date().getFullYear()} {church.fullName}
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
