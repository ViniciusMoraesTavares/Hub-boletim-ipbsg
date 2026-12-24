
import { Bulletin, Pastoral } from '../types';

import pdf737 from '/pdf/737 - A autoridade do Filho amado - Boletim virtual.pdf';
import pdf736 from '/pdf/736 - Uma igreja que produz frutos - Boletim virtual.pdf';
import pdf735 from '/pdf/735 - Quando Jesus passa - Boletim virtual.pdf';
import pdf734 from '/pdf/734 - Deixem vir a mim os pequeninos - Boletim virtual.pdf';
import pdf733 from '/pdf/733 - Até aqui nos ajudou o Senhor - Boletim virtual.pdf';
import pdf732 from '/pdf/732 - Quando a lei nos conduz a Cristo - Boletim virtual.pdf';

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
  title: 'A autoridade do Filho amado - Boletim',
  date: '27/12/2026',
  version: '737',
  pdf: pdf737,
  cover: '/images/capa_pastoral.png',
};

// ---- 2. Pastoral da semana -------------------------------------------------
export const pastoral: Pastoral = {
  title: 'A autoridade do Filho amado',
  author: 'Rev. Júlio Alexandre',
  paragraphs: [
    'Jesus retorna ao templo e é confrontado pelos líderes religiosos: “Com que autoridade fazes estas coisas?”. Eles não queriam conhecer a verdade, mas proteger sua posição e sua reputação. Por isso, quando Jesus pergunta se o batismo de João era do céu ou dos homens, preferem responder: “Não sabemos”. Em seguida, Jesus conta a parábola dos lavradores maus. O dono da vinha representa Deus; a vinha, o povo que ele plantou e cuidou; os servos enviados são os profetas; e o filho amado é o próprio Cristo. Deus demonstrou paciência enviando mensageiro após mensageiro, mas os lavradores rejeitaram, feriram e mataram seus enviados. Por fim, rejeitaram também o Filho. A parábola revela a gravidade da rebeldia humana. Deus concede privilégios, oferece oportunidades e chama ao arrependimento, mas sua paciência não deve ser confundida com aprovação.',

    'A graça nos convida a voltar para o Senhor; não podemos usá-la como desculpa para continuar resistindo à sua autoridade. Os líderes pensaram que, eliminando o Filho, poderiam tomar posse da vinha. Entretanto, Jesus cita o Salmo 118: “A pedra que os construtores rejeitaram, essa veio a ser a principal pedra”. A cruz não foi uma derrota inesperada. A maldade humana foi real, mas não conseguiu frustrar o plano soberano de Deus. A pergunta continua diante de nós: o que faremos com Jesus? Podemos tentar controlar a religião, defender nossa imagem e resistir à sua autoridade, ou podemos dobrar os joelhos, arrepender-nos e adorá-lo. Que não sejamos lavradores infiéis, mas servos que reconhecem que a vinha pertence ao Senhor.',
  ],
};

// ---- 3. Edições anteriores (mais recente → mais antiga) --------------------
export const previousBulletin1: Bulletin = {
  title: 'Uma igreja que produz frutos',
  date: '20/12/2026',
  version: '736',
  pdf: pdf736,
};

export const previousBulletin2: Bulletin = {
  title: 'Quando Jesus passa',
  date: '13/12/2026',
  version: '735',
  pdf: pdf735,
};

export const previousBulletin3: Bulletin = {
  title: 'Deixem vir a mim os pequeninos',
  date: '06/12/2026',
  version: '734',
  pdf: pdf734,
};

export const previousBulletin4: Bulletin = {
  title: 'Até aqui nos ajudou o Senhor',
  date: '29/11/2026',
  version: '733',
  pdf: pdf733,
};

export const previousBulletin5: Bulletin = {
  title: 'Quando a lei nos conduz a Cristo',
  date: '22/11/2026',
  version: '732',
  pdf: pdf732,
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
