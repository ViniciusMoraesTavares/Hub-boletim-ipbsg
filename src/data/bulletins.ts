import { Bulletin, Pastoral } from '../types';

import pdf736 from '/pdf/736 - Uma igreja que produz frutos - Boletim virtual.pdf';
import pdf735 from '/pdf/735 - Quando Jesus passa - Boletim virtual.pdf';
import pdf734 from '/pdf/734 - Deixem vir a mim os pequeninos - Boletim virtual.pdf';
import pdf733 from '/pdf/733 - Até aqui nos ajudou o Senhor - Boletim virtual.pdf';
import pdf732 from '/pdf/732 - Quando a lei nos conduz a Cristo - Boletim virtual.pdf';
import pdf731 from '/pdf/731 - Casamento uma aliança diante de Deus - Boletim virtual.pdf';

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
  title: 'Uma igreja que produz frutos - Boletim',
  date: '20/12/2026',
  version: '736',
  pdf: pdf736,
  cover: '/images/capa_pastoral.png',
};

// ---- 2. Pastoral da semana -------------------------------------------------
export const pastoral: Pastoral = {
  title: 'Uma igreja que produz frutos',
  author: 'Rev. Júlio Alexandre',
  paragraphs: [
    'Jesus entra em Jerusalém montado em um jumentinho como o Rei humilde anunciado pelos profetas. O povo o recebe com capas, ramos e aclamações, mas Jesus procura algo além de celebrações: ele procura frutos.',

    'No dia seguinte, encontra uma figueira cheia de folhas, mas sem frutos. As folhas indicavam que deveria haver frutos temporãos, porém a árvore era estéril. Essa figueira representa uma religiosidade de aparência, que parece viva por fora, mas não possui substância.',

    'Em seguida, Jesus entra no templo e expulsa os comerciantes. O lugar destinado à oração de todas as nações havia sido transformado em mercado e exploração. O templo tinha atividade religiosa, mas havia perdido sua finalidade. A figueira sem frutos e o templo sem oração revelam o mesmo problema: aparência espiritual sem verdadeira comunhão com Deus. Essa mensagem também confronta a igreja.',

    'Uma comunidade de discípulos deve ser casa de oração, casa de pecadores arrependidos, casa de perdão e casa para todas as nações. A oração é o termômetro da nossa vida com Deus. Ela não depende apenas de sentimentos, mas da confiança no caráter e nas promessas do Senhor.',

    'Que Cristo purifique nossa religião, retire de nós toda aparência sem fruto e faça de nossa vida um templo vivo. Que sejamos uma igreja que ora, reconhece suas falhas, acolhe pessoas de todos os povos e pratica o perdão. O Rei veio para formar uma comunidade que frutifica para a glória de Deus.',
  ],
};

// ---- 3. Edições anteriores (mais recente → mais antiga) --------------------
export const previousBulletin1: Bulletin = {
  title: 'Quando Jesus passa',
  date: '13/12/2026',
  version: '735',
  pdf: pdf735,
};

export const previousBulletin2: Bulletin = {
  title: 'Deixem vir a mim os pequeninos',
  date: '06/12/2026',
  version: '734',
  pdf: pdf734,
};

export const previousBulletin3: Bulletin = {
  title: 'Até aqui nos ajudou o Senhor',
  date: '29/11/2026',
  version: '733',
  pdf: pdf733,
};

export const previousBulletin4: Bulletin = {
  title: 'Quando a lei nos conduz a Cristo',
  date: '22/11/2026',
  version: '732',
  pdf: pdf732,
};

export const previousBulletin5: Bulletin = {
  title: 'Casamento uma aliança diante de Deus',
  date: '15/11/2026',
  version: '731',
  pdf: pdf731,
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
