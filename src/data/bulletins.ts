import { Bulletin, Pastoral } from '../types';

import pdf735 from '/pdf/735 - Quando Jesus passa - Boletim virtual.pdf';
import pdf734 from '/pdf/734 - Deixem vir a mim os pequeninos - Boletim virtual.pdf';
import pdf733 from '/pdf/733 - Até aqui nos ajudou o Senhor - Boletim virtual.pdf';
import pdf732 from '/pdf/732 - Quando a lei nos conduz a Cristo - Boletim virtual.pdf';
import pdf731 from '/pdf/731 - Casamento uma aliança diante de Deus - Boletim virtual.pdf';
import pdf730 from '/pdf/730 - Sal em nós mesmos - Boletim virtual.pdf';

/**
 * ============================================================================
 *  FONTE ÚNICA DE CONTEÚDO SEMANAL
 * ----------------------------------------------------------------------------
 *  Para atualizar o site a cada semana, edite SOMENTE este arquivo:
 *
 *   1. currentBulletin .... título, data, número, PDF e capa da edição atual
 *   2. pastoral ........... título, autor e parágrafos da pastoral da semana
 *   3. previousBulletins .. edições anteriores (número, título, data e PDF)
 *
 *  Todas as páginas (Home, Boletim, Pastorais, Arquivo) leem destes dados.
 *  Não há títulos, datas, números ou autores duplicados em nenhum outro lugar.
 * ============================================================================
 */

// ---- 1. Edição atual -------------------------------------------------------
export const currentBulletin: Bulletin = {
  title: 'Quando Jesus passa - Boletim',
  date: '13/12/2026',
  version: '735',
  pdf: pdf735,
  cover: '/images/capa_pastoral.png',
};

// ---- 2. Pastoral da semana -------------------------------------------------
export const pastoral: Pastoral = {
  title: 'Quando Jesus passa',
  author: 'Rev. Júlio Alexandre',
  paragraphs: [
    'Bartimeu está assentado à beira do caminho, cego e dependente da misericórdia dos outros. Sua condição o mantinha à margem, mas sua limitação não o impediu de reconhecer quem passava. Ouvindo que Jesus estava passando, começou a clamar: “Jesus, Filho de Davi, tem compaixão de mim!”. Bartimeu não tinha visão, mas enxergou pela fé aquilo que muitos ao redor não perceberam. Ele reconheceu Jesus como o Messias e entendeu que somente o Senhor poderia transformar sua história. A oposição não conseguiu silenciar sua esperança.',

    'Jesus parou e mandou chamá-lo. O grupo que antes tentava calá-lo agora dizia: “Tem bom ânimo; levanta-te, ele te chama”. Cristo não ignora o clamor de quem se aproxima com fé. Ele poderia simplesmente curá-lo, mas pergunta: “Que queres que eu te faça?”. A pergunta permite que Bartimeu expresse sua necessidade: “Mestre, que eu torne a ver”. A resposta de Jesus foi imediata: “Vai, a tua fé te salvou”.',

    'Ele não voltou à antiga vida, nem usou a bênção apenas para satisfazer seus próprios interesses. Aquele que foi encontrado à beira do caminho agora caminhava atrás de Cristo. Talvez você também esteja vivendo à margem, cercado por dificuldades e sem saber como mudar sua situação. Não permita que as vozes ao redor sufoquem seu clamor. Jesus continua passando e ouvindo quem o busca. Apresente a ele sua necessidade com sinceridade e confie em sua compaixão. O maior milagre não é apenas voltar a enxergar, mas passar a seguir Jesus pelo caminho. Que Deus abra os olhos de nossos corações!',
  ],
};

// ---- 3. Edições anteriores (mais recente → mais antiga) --------------------
export const previousBulletin1: Bulletin = {
  title: 'Deixem vir a mim os pequeninos',
  date: '06/12/2026',
  version: '734',
  pdf: pdf734,
};

export const previousBulletin2: Bulletin = {
  title: 'Até aqui nos ajudou o Senhor',
  date: '29/11/2026',
  version: '733',
  pdf: pdf733,
};

export const previousBulletin3: Bulletin = {
  title: 'Quando a lei nos conduz a Cristo',
  date: '22/11/2026',
  version: '732',
  pdf: pdf732,
};

export const previousBulletin4: Bulletin = {
  title: 'Casamento uma aliança diante de Deus',
  date: '15/11/2026',
  version: '731',
  pdf: pdf731,
};

export const previousBulletin5: Bulletin = {
  title: 'Sal em nós mesmos',
  date: '08/11/2026',
  version: '730',
  pdf: pdf730,
};

export const previousBulletins: Bulletin[] = [
  previousBulletin1,
  previousBulletin2,
  previousBulletin3,
  previousBulletin4,
  previousBulletin5,
];

// Lista completa com o atual seguido dos anteriores (mais recente → mais antigo).
// Usada apenas na página Arquivo, dedicada a todos os boletins.
export const bulletins: Bulletin[] = [currentBulletin, ...previousBulletins];

// Recorte com as 3 edições anteriores mais recentes, exibido na Home e na página Boletim.
export const recentBulletins: Bulletin[] = previousBulletins.slice(0, 3);
