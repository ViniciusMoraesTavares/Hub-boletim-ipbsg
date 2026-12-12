import React, { useEffect, useState } from 'react';
import { HeaderProps } from '../types';
import { Menu, X } from 'lucide-react';
import { FaChurch, FaBible, FaUserFriends, FaRegLightbulb, FaWhatsapp } from 'react-icons/fa';

// Tipo para o evento 'beforeinstallprompt' (não presente nas libs padrão do TS)
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform?: string[] | string }>;
};

const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  const menuItems = [
    { name: 'Pastoral', icon: FaBible, href: '#boletim' },
    { name: 'Sobre', icon: FaChurch, href: '#info' },
    { name: 'Sociedades', icon: FaUserFriends, href: '#sociedades' },
    { name: 'Quiz', icon: FaRegLightbulb, href: '#quiz' },
    { name: 'Contato', icon: FaWhatsapp, href: '#contato' },
  ];

  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      const bip = e as BeforeInstallPromptEvent;
      setDeferredPrompt(bip);
      setCanInstall(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setCanInstall(false);
      setDeferredPrompt(null);
    }
  };

  const handleMenuClick = (href: string) => {
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-100/70 bg-white/85 backdrop-blur-md">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#home');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group flex cursor-pointer items-center gap-3"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-100">
              <img
                src="/images/ipbsg_ico_convert.webp"
                alt="Logo IPB"
                className="h-8 w-8 object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-semibold text-brand-900 sm:text-lg">
                IPB de Santa Gertrudes
              </span>
            </span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => handleMenuClick(item.href)}
                  className="group inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-brand-50 hover:text-brand-800"
                >
                  <IconComponent
                    size={16}
                    className="text-brand-500 transition-colors duration-200 group-hover:text-brand-700"
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            {canInstall && (
              <button
                onClick={handleInstallClick}
                className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-2 text-brand-800 transition-colors hover:bg-brand-50"
                aria-label="Instalar aplicativo"
              >
                <img src="/images/ipbsg_ico_convert.webp" alt="Instalar" className="h-5 w-5" />
                <span className="text-sm font-medium">Instalar</span>
              </button>
            )}
            <button
              className="grid h-10 w-10 place-items-center rounded-xl border border-brand-100 text-brand-800 transition-colors duration-200 hover:bg-brand-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="animate-fade-in border-t border-brand-100 pb-4 md:hidden">
            <nav className="grid gap-1 pt-3" aria-label="Navegação mobile">
              {canInstall && (
                <button
                  onClick={handleInstallClick}
                  className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-brand-800 transition-colors duration-200 hover:bg-brand-50"
                >
                  <img src="/images/ipbsg_ico_convert.webp" alt="Instalar" className="h-5 w-5" />
                  <span className="font-medium">Instalar aplicativo</span>
                </button>
              )}
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleMenuClick(item.href)}
                    className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-brand-800 transition-colors duration-200 hover:bg-brand-50"
                  >
                    <IconComponent size={18} className="text-brand-500" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
