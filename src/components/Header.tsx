import React, { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { HeaderProps } from '../types';
import { Link, useRouter } from '../router/Router';
import { navItems } from '../data/nav';

// Tipo para o evento 'beforeinstallprompt' (não presente nas libs padrão do TS)
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform?: string[] | string }>;
};

const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  const { path } = useRouter();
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

  // Fecha o menu ao trocar de rota
  useEffect(() => {
    setIsMenuOpen(false);
  }, [path, setIsMenuOpen]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setCanInstall(false);
      setDeferredPrompt(null);
    }
  };

  const isActive = (to: string) => (to === '/' ? path === '/' : path.startsWith(to));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-100/70 bg-white/85 backdrop-blur-md">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-100">
              <img
                src="/images/ipbsg_ico_convert.webp"
                alt="Logo IPB de Santa Gertrudes"
                className="h-8 w-8 object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-semibold text-brand-900 sm:text-lg">
                IPB de Santa Gertrudes
              </span>
            </span>
          </Link>

          {/* Menu desktop */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(item.to) ? 'page' : undefined}
                className={`nav-link ${isActive(item.to) ? 'nav-link-active' : ''}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Ações à direita */}
          <div className="flex items-center gap-2">
            {canInstall && (
              <button
                onClick={handleInstallClick}
                className="hidden items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-2 text-sm font-medium text-brand-800 transition-colors hover:bg-brand-50 sm:inline-flex"
              >
                <Download size={16} aria-hidden="true" />
                Instalar
              </button>
            )}
            <button
              className="grid h-10 w-10 place-items-center rounded-xl border border-brand-100 text-brand-800 transition-colors duration-200 hover:bg-brand-50 lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="animate-fade-in border-t border-brand-100 bg-white/95 pb-5 backdrop-blur-md lg:hidden"
        >
          <nav className="container-page grid gap-1 pt-4" aria-label="Navegação mobile">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-brand-800 transition-colors duration-200 hover:bg-brand-50 ${
                    active ? 'bg-brand-50' : ''
                  }`}
                >
                  <Icon size={18} className="text-brand-500" aria-hidden="true" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}

            {canInstall && (
              <button
                onClick={handleInstallClick}
                className="mt-1 flex w-full items-center gap-3 rounded-2xl border border-brand-200 px-4 py-3 text-left text-brand-800 transition-colors duration-200 hover:bg-brand-50"
              >
                <Download size={18} aria-hidden="true" />
                <span className="font-medium">Instalar aplicativo</span>
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
