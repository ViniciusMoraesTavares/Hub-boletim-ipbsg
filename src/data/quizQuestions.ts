import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  // ---- Fáceis ----
  {
    id: 1,
    question: 'Qual passagem bíblica fundamenta a pastoral “Uma igreja que produz frutos”?',
    options: [
      'Marcos 11.1-25',
      'Marcos 10.46-52',
      'João 15.1-8',
      'Mateus 5.1-12',
      'Lucas 15.11-32',
    ],
    correctAnswer: 0,
    explanation: 'A pastoral é fundamentada em Marcos 11, que narra a entrada de Jesus em Jerusalém, o episódio da figueira sem frutos e a purificação do templo.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'Como Jesus entrou em Jerusalém, conforme descrito na pastoral?',
    options: [
      'Em um cavalo branco, acompanhado de um exército',
      'Montado em um jumentinho, como o Rei humilde anunciado pelos profetas',
      'A pé, escondido entre os peregrinos',
      'Em uma carruagem, com grande pompa',
      'Descendo do monte, cercado de anjos',
    ],
    correctAnswer: 1,
    explanation: 'Jesus entra em Jerusalém montado em um jumentinho, apresentando-se como o Rei humilde anunciado pelos profetas, e não como um conquistador terreno.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'O que Jesus procurava além das celebrações do povo?',
    options: [
      'Mais aclamações e homenagens',
      'Presentes e ofertas dos comerciantes',
      'Frutos',
      'Um lugar de destaque no templo',
      'O reconhecimento dos líderes religiosos',
    ],
    correctAnswer: 2,
    explanation: 'Apesar de ser recebido com capas, ramos e aclamações, Jesus procurava algo além de celebrações: ele procurava frutos.',
    difficulty: 'easy',
  },

  // ---- Médias ----
  {
    id: 4,
    question: 'O que Jesus encontrou na figueira no dia seguinte?',
    options: [
      'Uma figueira sem folhas e carregada de frutos',
      'Uma figueira completamente seca e sem vida',
      'Uma figueira com frutos escondidos entre as pedras',
      'Uma figueira cheia de folhas, mas sem frutos',
      'Uma figueira com apenas um único fruto maduro',
    ],
    correctAnswer: 3,
    explanation: 'Jesus encontra uma figueira cheia de folhas, mas sem frutos. As folhas indicavam que deveria haver frutos temporãos, porém a árvore era estéril.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'Segundo a pastoral, o que a figueira sem frutos representa?',
    options: [
      'Uma árvore doente que precisava de cuidados',
      'Um sinal de que a colheita ainda não havia chegado',
      'A necessidade de mais trabalho dos agricultores',
      'Uma advertência sobre os perigos da natureza',
      'Uma religiosidade de aparência, que parece viva por fora, mas não possui substância',
    ],
    correctAnswer: 4,
    explanation: 'A figueira representa uma religiosidade de aparência, que parece viva exteriormente, mas não possui substância nem verdadeira comunhão com Deus.',
    difficulty: 'medium',
  },
  {
    id: 6,
    question: 'O que Jesus fez ao entrar no templo?',
    options: [
      'Expulsou os comerciantes, pois o lugar havia sido transformado em mercado e exploração',
      'Reorganizou os turnos dos sacerdotes',
      'Apenas ensinou aos discípulos em silêncio',
      'Abençoou os negócios dos comerciantes',
      'Ordenou que o templo fosse fechado para sempre',
    ],
    correctAnswer: 0,
    explanation: 'Jesus expulsa os comerciantes porque o lugar destinado à oração de todas as nações havia sido transformado em mercado e exploração.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question: 'Segundo a pastoral, qual era a finalidade do templo que havia sido perdida?',
    options: [
      'Ser um lugar de sacrifícios de animais',
      'Ser lugar destinado à oração de todas as nações',
      'Ser o centro comercial de Jerusalém',
      'Ser a morada dos líderes religiosos',
      'Ser um espaço reservado apenas aos sacerdotes',
    ],
    correctAnswer: 1,
    explanation: 'O templo tinha atividade religiosa, mas havia perdido sua finalidade: ser o lugar destinado à oração de todas as nações.',
    difficulty: 'medium',
  },

  // ---- Difíceis ----
  {
    id: 8,
    question: 'Segundo a pastoral, o que a figueira sem frutos e o templo sem oração revelam juntos?',
    options: [
      'Dois problemas diferentes, sem relação entre si',
      'Que a natureza e o templo deveriam ser abandonados',
      'O mesmo problema: aparência espiritual sem verdadeira comunhão com Deus',
      'Que Jesus rejeitava completamente o povo de Israel',
      'Que a oração era desnecessária no templo',
    ],
    correctAnswer: 2,
    explanation: 'A figueira sem frutos e o templo sem oração revelam o mesmo problema: aparência espiritual sem verdadeira comunhão com Deus. Essa mensagem também confronta a igreja.',
    difficulty: 'hard',
  },
  {
    id: 9,
    question: 'Segundo a pastoral, o que é apresentado como “o termômetro da nossa vida com Deus”?',
    options: [
      'A frequência aos cultos',
      'O conhecimento das Escrituras',
      'A participação nas festas religiosas',
      'A oração',
      'As obras de caridade',
    ],
    correctAnswer: 3,
    explanation: 'A pastoral afirma que a oração é o termômetro da nossa vida com Deus. Ela não depende apenas de sentimentos, mas da confiança no caráter e nas promessas do Senhor.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question: 'Qual afirmação melhor resume a mensagem central da pastoral “Uma igreja que produz frutos”?',
    options: [
      'A igreja deve se preocupar principalmente com a beleza de suas celebrações e de sua aparência exterior',
      'O que importa é manter muitas atividades religiosas, ainda que faltem frutos',
      'A vida cristã depende apenas de sentimentos e emoções religiosas',
      'A igreja deve evitar acolher pessoas de outros povos para preservar sua pureza',
      'Deus espera frutos reais: uma igreja que ora, reconhece suas falhas, acolhe pessoas de todos os povos e pratica o perdão',
    ],
    correctAnswer: 4,
    explanation: 'A mensagem central é o chamado a uma fé com frutos: uma igreja que ora, reconhece suas falhas, acolhe pessoas de todos os povos e pratica o perdão, frutificando para a glória de Deus.',
    difficulty: 'hard',
  },
];

const __distribution = [0, 0, 0, 0, 0];

for (const q of quizQuestions) {
  const idx = q.correctAnswer;
  if (idx >= 0 && idx <= 4) __distribution[idx]++;
}

const __min = Math.min(...__distribution);
const __max = Math.max(...__distribution);

if (__distribution.some((c) => c === 0)) {
  console.error(
    'Quiz correctAnswer distribution missing one or more indices',
    __distribution,
  );
} else if (__max - __min > 1) {
  console.warn(
    'Quiz correctAnswer distribution unbalanced',
    __distribution,
  );
}