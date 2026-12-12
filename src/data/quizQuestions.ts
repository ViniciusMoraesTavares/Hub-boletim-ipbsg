import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  // ---- Fáceis ----
  {
    id: 1,
    question: 'Qual passagem bíblica fundamenta a pastoral “Quando Jesus passa”?',
    options: [
      'Marcos 9.42-50',
      'Marcos 10.13-16',
      'Marcos 10.46-52',
      'Lucas 18.9-14',
      'João 9.1-12',
    ],
    correctAnswer: 2,
    explanation: 'A pastoral é fundamentada em Marcos 10.46-52, passagem que relata o encontro de Jesus com Bartimeu, um homem cego que clamou por misericórdia e recebeu a cura.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'Onde Bartimeu estava quando Jesus passava?',
    options: [
      'Assentado à beira do caminho',
      'Dentro de uma sinagoga',
      'À entrada de sua própria casa',
      'No meio de uma multidão',
      'Próximo ao templo',
    ],
    correctAnswer: 0,
    explanation: 'Bartimeu estava assentado à beira do caminho, cego e dependente da misericórdia dos outros. Sua condição o mantinha à margem da sociedade.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'O que Bartimeu clamou quando soube que Jesus estava passando?',
    options: [
      'Senhor, tem misericórdia dos discípulos!',
      'Mestre, ensina-me a seguir os teus mandamentos!',
      'Jesus, filho de José, ajuda-me!',
      'Filho de Deus, lembra-te de mim!',
      'Jesus, Filho de Davi, tem compaixão de mim!',
    ],
    correctAnswer: 4,
    explanation: 'Bartimeu clamou: “Jesus, Filho de Davi, tem compaixão de mim!”. Seu clamor demonstrava que ele reconhecia em Jesus aquele que poderia transformar sua história.',
    difficulty: 'easy',
  },

  // ---- Médias ----
  {
    id: 4,
    question: 'O que a atitude de Bartimeu revela sobre sua fé, apesar de sua cegueira?',
    options: [
      'Que ele conhecia todos os ensinamentos de Jesus',
      'Que ele conseguiu reconhecer Jesus como o Messias, mesmo sem enxergar fisicamente',
      'Que ele acreditava que sua condição seria resolvida apenas pela ajuda da multidão',
      'Que ele não precisava de ajuda para mudar sua situação',
      'Que ele já havia presenciado outros milagres realizados por Jesus',
    ],
    correctAnswer: 1,
    explanation: 'Bartimeu não tinha visão física, mas reconheceu pela fé quem era Jesus. Enquanto muitos ao redor não perceberam plenamente sua identidade, ele o reconheceu como o Messias.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'Como as pessoas que acompanhavam Jesus reagiram depois que ele mandou chamar Bartimeu?',
    options: [
      'Continuaram tentando impedir sua aproximação',
      'Ignoraram a ordem de Jesus e seguiram viagem',
      'Pediram que Bartimeu aguardasse até o fim do caminho',
      'Passaram a encorajá-lo, dizendo: “Tem bom ânimo; levanta-te, ele te chama”',
      'Levaram Bartimeu diretamente aos discípulos',
    ],
    correctAnswer: 3,
    explanation: 'Aqueles que antes tentavam silenciar Bartimeu passaram a encorajá-lo quando Jesus o chamou. A mudança de atitude é destacada na narrativa da pastoral.',
    difficulty: 'medium',
  },
  {
    id: 6,
    question: 'Por que Jesus perguntou a Bartimeu: “Que queres que eu te faça?”, mesmo sabendo de sua condição?',
    options: [
      'Para que Bartimeu expressasse sua necessidade com clareza',
      'Para testar se Bartimeu conhecia corretamente os mandamentos',
      'Para descobrir se ele realmente estava cego',
      'Para que a multidão decidisse qual milagre deveria acontecer',
      'Para ensinar que Jesus não conhecia as necessidades das pessoas',
    ],
    correctAnswer: 0,
    explanation: 'A pergunta de Jesus permitiu que Bartimeu expressasse sua necessidade: “Mestre, que eu torne a ver”. A pastoral destaca a importância de apresentar nossas necessidades ao Senhor com sinceridade.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question: 'O que aconteceu com Bartimeu depois de receber a cura de Jesus?',
    options: [
      'Retornou à beira do caminho para continuar pedindo ajuda',
      'Permaneceu com a multidão para contar sua história',
      'Foi procurar os discípulos para agradecer pela intercessão',
      'Voltou para sua antiga vida e seguiu seus próprios interesses',
      'Passou a seguir Jesus pelo caminho',
    ],
    correctAnswer: 4,
    explanation: 'Bartimeu não utilizou a bênção apenas para satisfazer seus próprios interesses. Aquele que estava à margem do caminho passou a seguir Jesus, demonstrando uma mudança de direção em sua vida.',
    difficulty: 'medium',
  },

  // ---- Difíceis ----
  {
    id: 8,
    question: 'Qual contraste a pastoral apresenta ao afirmar que Bartimeu não tinha visão, mas enxergou pela fé aquilo que muitos ao redor não perceberam?',
    options: [
      'A diferença entre a capacidade física e o conhecimento intelectual',
      'A superioridade de Bartimeu sobre todos os discípulos de Jesus',
      'A diferença entre enxergar fisicamente e reconhecer, pela fé, quem Jesus realmente é',
      'A ideia de que a cegueira física sempre produz maior espiritualidade',
      'A incapacidade da multidão de compreender qualquer ensinamento de Jesus',
    ],
    correctAnswer: 2,
    explanation: 'O contraste destaca que a verdadeira percepção de quem Jesus é não depende da visão física. Bartimeu, embora cego, reconheceu Jesus como o Messias e confiou em sua compaixão.',
    difficulty: 'hard',
  },
  {
    id: 9,
    question: 'Segundo a pastoral, qual foi a principal transformação na vida de Bartimeu após seu encontro com Jesus?',
    options: [
      'Ele deixou de depender dos outros e passou a viver sem precisar de ninguém',
      'Ele passou da condição de alguém à margem do caminho para alguém que seguia a Cristo',
      'Ele conquistou uma posição de destaque entre os discípulos',
      'Ele passou a utilizar sua experiência para obter reconhecimento da multidão',
      'Ele abandonou sua antiga cidade para começar uma vida completamente independente',
    ],
    correctAnswer: 1,
    explanation: 'A transformação não se limitou à recuperação da visão. Bartimeu passou a seguir Jesus pelo caminho. A pastoral apresenta esse discipulado como o maior milagre de seu encontro com Cristo.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question: 'Qual afirmação melhor resume a mensagem central da pastoral “Quando Jesus passa”?',
    options: [
      'A solução para as dificuldades depende principalmente da capacidade de ignorar as opiniões das pessoas',
      'A fé verdadeira garante que todas as limitações e dificuldades da vida serão imediatamente removidas',
      'O maior propósito de buscar Jesus é receber as bênçãos necessárias para retomar a antiga vida',
      'Devemos clamar a Jesus com fé, apresentar nossas necessidades com sinceridade e, acima de tudo, segui-lo pelo caminho',
      'A experiência de Bartimeu ensina que somente aqueles que possuem limitações físicas precisam da compaixão de Cristo',
    ],
    correctAnswer: 3,
    explanation: 'A pastoral ensina que devemos buscar Jesus com fé e confiar em sua compaixão. Entretanto, o maior milagre não é apenas receber uma bênção, mas ter a vida transformada e passar a seguir Cristo.',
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