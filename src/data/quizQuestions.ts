import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  // ---- Fáceis ----
  {
    id: 1,
    question: 'Qual passagem bíblica fundamenta a pastoral “Deixem vir a mim os pequeninos”?',
    options: [
      'Marcos 9.42-50',
      'Marcos 10.13-16',
      'Mateus 18.1-6',
      'Lucas 15.11-32',
      'João 6.1-15',
    ],
    correctAnswer: 1,
    explanation: 'A pastoral é fundamentada em Marcos 10.13-16, passagem em que algumas pessoas levam crianças a Jesus, os discípulos tentam impedi-las e Cristo as recebe e abençoa.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'Como os discípulos reagiram quando algumas pessoas levaram crianças até Jesus?',
    options: [
      'Tentaram impedir que elas se aproximassem',
      'Convidaram Jesus a ensinar primeiro aos pais',
      'Organizaram uma fila para que fossem atendidas',
      'Abençoaram as crianças antes de Jesus',
      'Pediram que as crianças retornassem em outro momento',
    ],
    correctAnswer: 0,
    explanation: 'Os discípulos tentaram impedir que as crianças se aproximassem de Jesus. Diante dessa atitude, o Mestre ficou indignado e ordenou que não as impedissem.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'Segundo a pastoral, como Jesus demonstrou seu cuidado pelas crianças?',
    options: [
      'Ensinou que elas deveriam esperar até compreenderem melhor a fé',
      'Pediu que os discípulos cuidassem delas enquanto continuava ensinando',
      'Recebeu-as nos braços, impôs as mãos sobre elas e as abençoou',
      'Determinou que somente seus pais poderiam se aproximar dele',
      'Afirmou que elas deveriam primeiro aprender todos os mandamentos',
    ],
    correctAnswer: 2,
    explanation: 'Jesus não apenas permitiu que as crianças se aproximassem, mas as recebeu nos braços, impôs as mãos sobre elas e as abençoou. Essa atitude revela o valor que Cristo dá aos pequeninos.',
    difficulty: 'easy',
  },

  // ---- Médias ----
  {
    id: 4,
    question: 'Quais atitudes a pastoral destaca como responsabilidades dos pais e responsáveis na formação espiritual das crianças?',
    options: [
      'Garantir uma educação formal e ensinar regras de comportamento',
      'Deixar a formação espiritual exclusivamente aos cuidados da igreja',
      'Priorizar atividades religiosas apenas quando elas forem mais velhas',
      'Conduzi-las a Jesus, ensinando a Palavra, orando com elas e oferecendo exemplo de fé',
      'Concentrar-se no comportamento externo, sem abordar a fé',
    ],
    correctAnswer: 3,
    explanation: 'A pastoral ensina que pais e responsáveis devem conduzir as crianças a Jesus por meio do ensino da Palavra, da oração e de um exemplo de fé. Essa responsabilidade não deve ser deixada para depois.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'Quais atitudes podem criar obstáculos para que as crianças se aproximem de Cristo?',
    options: [
      'Ensino bíblico, oração e participação na comunidade',
      'Negligência, mau exemplo, hipocrisia e palavras que ferem',
      'Acolhimento, cuidado e dedicação',
      'Confiança, dependência e humildade',
      'Amor, paciência e orientação espiritual',
    ],
    correctAnswer: 1,
    explanation: 'A pastoral adverte que as crianças podem ser afastadas de Cristo pela negligência, pelo mau exemplo, pela hipocrisia e por palavras que ferem. Por isso, toda a comunidade deve avaliar suas atitudes.',
    difficulty: 'medium',
  },
  {
    id: 6,
    question: 'Segundo a pastoral, qual deve ser a postura da igreja em relação às novas gerações?',
    options: [
      'Deixar o cuidado espiritual das crianças exclusivamente para suas famílias',
      'Concentrar seus recursos nas atividades destinadas aos adultos',
      'Esperar que as crianças procurem espontaneamente os ensinamentos cristãos',
      'Priorizar apenas o ensino teórico, sem investir em relacionamentos e cuidado',
      'Acolhê-las com amor, cuidado e dedicação, oferecendo o melhor de seu tempo e de seus recursos',
    ],
    correctAnswer: 4,
    explanation: 'A pastoral afirma que a igreja também é responsável por acolher as novas gerações. Isso exige amor, cuidado, dedicação e disposição para oferecer o melhor de seu tempo e de seus recursos.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question: 'O que significa receber o Reino de Deus como uma criança, segundo a explicação da pastoral?',
    options: [
      'Aproximar-se de Deus com confiança, dependência e humildade',
      'Considerar que as crianças são naturalmente perfeitas e não precisam de orientação',
      'Abandonar o conhecimento bíblico para manter uma fé simples',
      'Depender exclusivamente de outras pessoas para desenvolver a fé',
      'Entender que somente as crianças podem fazer parte do Reino de Deus',
    ],
    correctAnswer: 0,
    explanation: 'A pastoral esclarece que receber o Reino como uma criança não significa considerá-la perfeita. Significa aproximar-se de Deus com confiança, dependência e humildade, reconhecendo que precisamos ser cuidados por ele.',
    difficulty: 'medium',
  },

  // ---- Difíceis ----
  {
    id: 8,
    question: 'Por que a pastoral afirma que nenhuma igreja pode considerar-se madura se não cuida daqueles que estão começando a caminhar na fé?',
    options: [
      'Porque o crescimento numérico da igreja depende exclusivamente da quantidade de crianças presentes',
      'Porque as crianças devem assumir as responsabilidades dos adultos desde cedo',
      'Porque o cuidado com as novas gerações faz parte da responsabilidade espiritual de toda a comunidade cristã',
      'Porque o trabalho com crianças deve substituir as demais atividades da igreja',
      'Porque a maturidade da igreja é determinada pela quantidade de programas infantis oferecidos',
    ],
    correctAnswer: 2,
    explanation: 'A pastoral ensina que cuidar das crianças não é uma atividade secundária ou opcional. Acolher e conduzir as novas gerações a Cristo é uma responsabilidade de toda a comunidade e demonstra seu compromisso com a fé.',
    difficulty: 'hard',
  },
  {
    id: 9,
    question: 'Qual é a relação entre o acolhimento das crianças por Jesus e a responsabilidade da comunidade cristã apresentada na pastoral?',
    options: [
      'O acolhimento de Jesus demonstra que somente os pais devem se preocupar com a formação espiritual dos filhos',
      'A atitude de Jesus mostra que as crianças devem ser recebidas e valorizadas, e a comunidade deve agir de modo a facilitar sua aproximação de Cristo',
      'O exemplo de Jesus ensina que as crianças devem participar apenas de atividades religiosas específicas',
      'A atitude de Jesus indica que o cuidado com as crianças é importante somente quando elas demonstram interesse pela fé',
      'O acolhimento de Jesus mostra que a igreja deve evitar orientar as crianças para não interferir em sua aproximação de Cristo',
    ],
    correctAnswer: 1,
    explanation: 'Jesus recebeu e abençoou as crianças, demonstrando seu valor. A pastoral aplica esse exemplo à comunidade cristã, que deve acolher os pequeninos e evitar atitudes que dificultem seu encontro com Cristo.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question: 'Qual afirmação melhor resume a mensagem central da pastoral “Deixem vir a mim os pequeninos”?',
    options: [
      'A formação espiritual das crianças deve ser responsabilidade exclusiva dos pais, enquanto a igreja se concentra nos adultos',
      'As crianças devem ser consideradas perfeitas e naturalmente preparadas para compreender o Reino de Deus',
      'O cuidado com as novas gerações deve acontecer apenas por meio de atividades específicas, sem envolver toda a comunidade',
      'Pais e igreja devem conduzir as crianças a Cristo, acolhendo-as com amor e evitando obstáculos, enquanto todos aprendem a receber o Reino com confiança e humildade',
      'A aproximação das crianças com Jesus deve acontecer somente quando elas tiverem maturidade suficiente para compreender seus ensinamentos',
    ],
    correctAnswer: 3,
    explanation: 'A pastoral destaca que pais, responsáveis e igreja devem trabalhar para conduzir as crianças a Cristo, oferecendo ensino, exemplo, acolhimento e cuidado. Também ensina que todos devem receber o Reino com confiança, dependência e humildade.',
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
