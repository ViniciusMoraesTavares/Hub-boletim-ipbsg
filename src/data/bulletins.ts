import { Bulletin } from '../types';

import pdf734 from '/pdf/734 - Deixem vir a mim os pequeninos - Boletim virtual.pdf';
import pdf733 from '/pdf/733 - Até aqui nos ajudou o Senhor - Boletim virtual.pdf';
import pdf732 from '/pdf/732 - Quando a lei nos conduz a Cristo - Boletim virtual.pdf';
import pdf731 from '/pdf/731 - Casamento uma aliança diante de Deus - Boletim virtual.pdf';

// Boletim atual (mais recente)
export const currentBulletin: Bulletin = {
  title: 'Deixem vir a mim os pequeninos',
  date: '06/12/2026',
  version: '734',
  pdf: pdf734,
};

export const previousBulletin1: Bulletin = {
  title: 'Até aqui nos ajudou o Senhor',
  date: '29/11/2026',
  version: '733',
  pdf: pdf733,
};

export const previousBulletin2: Bulletin = {
  title: 'Quando a lei nos conduz a Cristo',
  date: '22/11/2026',
  version: '732',
  pdf: pdf732,
};

export const previousBulletin3: Bulletin = {
  title: 'Casamento uma aliança diante de Deus',
  date: '15/11/2026',
  version: '731',
  pdf: pdf731,
};

export const previousBulletins: Bulletin[] = [
  previousBulletin1,
  previousBulletin2,
  previousBulletin3,
];

// Lista completa com o atual seguido dos anteriores (mais recente → mais antigo)
export const bulletins: Bulletin[] = [currentBulletin, ...previousBulletins];

const __datesOk = (
  currentBulletin.date === '06/12/2026' &&
  previousBulletin1.date === '29/11/2026' &&
  previousBulletin2.date === '22/11/2026' &&
  previousBulletin3.date === '15/11/2026'
);

if (!__datesOk) {
  console.error('Bulletin dates misconfigured');
}
