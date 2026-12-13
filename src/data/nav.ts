import {
  Home,
  BookOpen,
  ScrollText,
  Archive,
  Lightbulb,
  Users,
  Church,
  MessageCircle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  name: string;
  to: string;
  icon: LucideIcon;
}

/** Arquitetura de navegação da versão 2.0. */
export const navItems: NavItem[] = [
  { name: 'Início', to: '/', icon: Home },
  { name: 'Boletim', to: '/boletim', icon: BookOpen },
  { name: 'Pastorais', to: '/pastorais', icon: ScrollText },
  { name: 'Arquivo', to: '/arquivo', icon: Archive },
  { name: 'Quiz', to: '/quiz', icon: Lightbulb },
  { name: 'Sociedades', to: '/sociedades', icon: Users },
  { name: 'Igreja', to: '/igreja', icon: Church },
  { name: 'Contato', to: '/contato', icon: MessageCircle },
];
