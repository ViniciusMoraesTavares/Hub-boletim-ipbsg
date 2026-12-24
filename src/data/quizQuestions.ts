
import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  // ---- Fáceis ----
  {
    id: 1,
    question: 'Qual passagem bíblica fundamenta a pastoral “A autoridade do Filho amado”?',
    options: [
      'Marcos 10.46-52',
      'Marcos 11.27–12.12',
      'Mateus 5.1-12',
      'Lucas 15.11-32',
      'João 15.1-8',
    ],
    correctAnswer: 1,
    explanation: 'A pastoral é fundamentada em Marcos 11.27–12.12, que apresenta o questionamento da autoridade de Jesus e a parábola dos lavradores maus.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'Qual pergunta os líderes religiosos fizeram a Jesus no templo?',
    options: [
      'Por que não expulsas os romanos?',
      'Quando estabelecerás teu reino?',
      'Quem te deu autoridade para ensinar?',
      'Com que autoridade fazes estas coisas?',
      'Por que não realizas mais milagres?',
    ],
    correctAnswer: 3,
    explanation: 'Os líderes religiosos confrontaram Jesus perguntando: “Com que autoridade fazes estas coisas?”. Eles questionavam sua autoridade no templo.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'Como os líderes religiosos responderam quando Jesus perguntou se o batismo de João era do céu ou dos homens?',
    options: [
      'Não sabemos',
      'Era certamente do céu',
      'Era apenas uma tradição humana',
      'João não tinha autoridade alguma',
      'O batismo vinha dos sacerdotes',
    ],
    correctAnswer: 0,
    explanation: 'Os líderes preferiram responder “Não sabemos”, pois estavam mais preocupados em proteger sua posição e reputação do que em reconhecer a verdade.',
    difficulty: 'easy',
  },

  // ---- Médias ----
  {
    id: 4,
    question: 'Na parábola dos lavradores maus, quem representa o dono da vinha?',
    options: [
      'João Batista',
      'Os líderes religiosos',
      'Deus',
      'O povo de Jerusalém',
      'Os profetas',
    ],
    correctAnswer: 2,
    explanation: 'O dono da vinha representa Deus, que plantou, cuidou e concedeu privilégios ao seu povo.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'Na interpretação apresentada pela pastoral, quem são os servos enviados pelo dono da vinha?',
    options: [
      'Os discípulos de Jesus',
      'Os governantes de Israel',
      'Os sacerdotes do templo',
      'Os anjos enviados do céu',
      'Os profetas',
    ],
    correctAnswer: 4,
    explanation: 'Os servos enviados pelo dono da vinha representam os profetas, mensageiros de Deus que foram rejeitados e maltratados pelos lavradores.',
    difficulty: 'medium',
  },
  {
    id: 6,
    question: 'Quem é representado pelo filho amado na parábola dos lavradores maus?',
    options: [
      'O próprio Cristo',
      'João Batista',
      'Moisés',
      'O rei Davi',
      'O profeta Elias',
    ],
    correctAnswer: 0,
    explanation: 'O filho amado representa o próprio Jesus Cristo, enviado por Deus e rejeitado pelos lavradores.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question: 'O que a atitude dos lavradores revela sobre a rebeldia humana?',
    options: [
      'Que os homens sempre reconhecem a autoridade de Deus',
      'Que a rejeição dos profetas foi apenas um problema político',
      'Que os lavradores não compreenderam como administrar a vinha',
      'Que o ser humano pode receber privilégios de Deus e ainda assim resistir à sua autoridade',
      'Que Deus deixou de demonstrar paciência com seu povo',
    ],
    correctAnswer: 3,
    explanation: 'A parábola revela que, mesmo recebendo privilégios, oportunidades e chamados ao arrependimento, o ser humano pode permanecer rebelde e rejeitar os mensageiros de Deus.',
    difficulty: 'medium',
  },

  // ---- Difíceis ----
  {
    id: 8,
    question: 'Segundo a pastoral, por que a paciência de Deus não deve ser confundida com aprovação?',
    options: [
      'Porque Deus não se importa com as atitudes humanas',
      'Porque a paciência divina não elimina a gravidade da rebeldia nem dispensa o arrependimento',
      'Porque Deus oferece oportunidades apenas aos líderes religiosos',
      'Porque a graça permite que as pessoas continuem resistindo à sua autoridade',
      'Porque Deus deixou de enviar seus mensageiros ao mundo',
    ],
    correctAnswer: 1,
    explanation: 'Deus demonstra paciência enviando seus mensageiros e oferecendo oportunidades, mas isso não significa que aprove a rebeldia humana. Sua graça nos chama ao arrependimento.',
    difficulty: 'hard',
  },
  {
    id: 9,
    question: 'O que Jesus ensina ao citar o Salmo 118: “A pedra que os construtores rejeitaram, essa veio a ser a principal pedra”?',
    options: [
      'Que os líderes religiosos tinham autoridade definitiva sobre o povo',
      'Que a rejeição de Jesus encerraria o plano de Deus',
      'Que a cruz foi uma derrota inesperada para Deus',
      'Que os profetas deveriam assumir o lugar do Filho',
      'Que a rejeição de Cristo não impediria o cumprimento do plano soberano de Deus',
    ],
    correctAnswer: 4,
    explanation: 'A citação do Salmo 118 mostra que Jesus, embora rejeitado pelos homens, é a pedra principal. A maldade humana não conseguiu frustrar o plano soberano de Deus.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question: 'Qual atitude melhor representa a resposta esperada diante da autoridade de Jesus, conforme a mensagem central da pastoral?',
    options: [
      'Controlar a religião para preservar nossa reputação',
      'Ignorar as advertências de Deus enquanto houver tempo',
      'Dobrar os joelhos, arrepender-se, adorar a Cristo e reconhecer que a vinha pertence ao Senhor',
      'Defender nossos privilégios acima da verdade',
      'Resistir à autoridade de Cristo para manter nossa própria vontade',
    ],
    correctAnswer: 2,
    explanation: 'A pastoral nos chama a reconhecer a autoridade de Cristo, abandonar a resistência, arrepender-nos e adorá-lo, vivendo como servos fiéis que reconhecem que a vinha pertence ao Senhor.',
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
