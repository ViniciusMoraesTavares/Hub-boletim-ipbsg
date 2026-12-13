import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export const church = {
  name: 'Igreja Presbiteriana',
  city: 'de Santa Gertrudes',
  fullName: 'Igreja Presbiteriana de Santa Gertrudes',
  since: 1989,
  summary:
    'Uma igreja reformada, bíblica e acolhedora, servindo a Cristo e à cidade desde 1989.',
  instagramHandle: '@ipb.sg',
  instagramUrl: 'https://www.instagram.com/ipb.sg/?hl=pt-br',
  instagramEmbed: 'https://www.instagram.com/ipb.sg/embed',
  driveUrl:
    'https://drive.google.com/drive/folders/1vgZMeqAMgOh8gdf_1yVfn--7Y-XlmN1J?usp=drive_link',
};

export interface ContactItem {
  icon: IconType;
  label: string;
  value: string;
  link: string;
}

export const contactInfo: ContactItem[] = [
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '(19) 91000-4906',
    link: 'https://wa.me/5519910004906',
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    value: '@ipb.sg',
    link: 'https://www.instagram.com/ipb.sg/?hl=pt-br',
  },
];

export const addressLines = [
  'R. Ver. Gregório Aparecido Swenson, 245',
  'Jardim Luciana',
  'CEP: 13513-162',
  'Santa Gertrudes - SP',
  'CNPJ: 00.452.788/0001-77',
];

export const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('R. Ver. Gregório Aparecido Swenson, 245 - Jardim Luciana, Santa Gertrudes - SP, 13513-162');

export interface ScheduleItem {
  day: string;
  times: string[];
}

export const scheduleInfo: ScheduleItem[] = [
  { day: 'Domingo', times: ['09h00 - Escola Dominical', '19h00 - Culto Vespertino'] },
  { day: 'Segunda', times: ['19h30 - Reunião nos Lares'] },
  { day: 'Quarta', times: ['19h30 - Estudo Bíblico'] },
];

/** Imagens de "Momentos Especiais" já existentes no projeto. */
export const specialMoments = [
  '/images/IMG-20241218-WA0123_convert.webp',
  '/images/TEMPLO-CULTO-LOUVOR_convert.webp',
  '/images/TEMPLO-CULTO-CEIA_convert.webp',
  '/images/Un1co_convert.webp',
];

export const infoCards = [
  {
    title: 'Nossa História',
    description:
      'Nossa igreja foi organizada em 1989 e, desde então, tem caminhado firmada na Palavra de Deus. Ao longo dos anos, temos buscado proclamar o Evangelho de Cristo e servir nossa cidade com fidelidade.',
  },
  {
    title: 'Nossa Comunidade',
    description:
      'Somos uma igreja bíblica, reformada e acolhedora. Vivemos para a glória de Deus e cremos que o verdadeiro sentido da vida está no Deus Criador, que fez todas as coisas com propósito. Caminhamos lado a lado, sofrendo e nos alegrando juntos, fortalecidos por Cristo Jesus.',
  },
  {
    title: 'Nossa Missão',
    description:
      'Nossa missão é glorificar a Deus em tudo o que fazemos, anunciar com clareza o Evangelho de Jesus Cristo e discipular pessoas para uma vida de fé, serviço e amor. Queremos ser uma igreja que proclama a verdade, acolhe em amor e serve com compaixão.',
  },
];
