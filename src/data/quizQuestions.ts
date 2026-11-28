import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  // ---- Fáceis ----
  {
    id: 1,
    question: 'Qual passagem bíblica está relacionada à declaração “Até aqui nos ajudou o Senhor”?',
    options: [
      'Josué 1.1-9',
      'Salmos 23.1-6',
      '1 Samuel 7.12',
      'Êxodo 20.1-17',
      '2 Crônicas 7.14',
    ],
    correctAnswer: 2,
    explanation: 'A declaração está em 1 Samuel 7.12. Após uma vitória sobre os filisteus, Samuel levantou uma pedra e a chamou de Ebenézer, dizendo que até ali o Senhor havia ajudado o seu povo.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'Quantos anos de organização a igreja celebra na pastoral?',
    options: [
      '37 anos',
      '25 anos',
      '30 anos',
      '40 anos',
      '50 anos',
    ],
    correctAnswer: 0,
    explanation: 'A pastoral celebra os 37 anos de organização da igreja, lembrando sua trajetória e reconhecendo a fidelidade de Deus durante esse período.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'Segundo a lembrança do primeiro aniversário, o que tornou possível a realização da obra da igreja?',
    options: [
      'A existência de grandes recursos financeiros e estruturas imponentes',
      'A capacidade administrativa dos primeiros líderes',
      'O crescimento numérico da comunidade desde o início',
      'O reconhecimento da igreja pelas pessoas da cidade',
      'A energia de Cristo operando nos irmãos',
    ],
    correctAnswer: 4,
    explanation: 'A frase registrada no primeiro aniversário afirmava que a obra só foi alcançada porque a energia de Cristo operava nos irmãos. A pastoral reforça que a igreja chegou até aqui pela graça e pelo poder do Senhor.',
    difficulty: 'easy',
  },

  // ---- Médias ----
  {
    id: 4,
    question: 'O que a pastoral ensina sobre o crescimento da igreja ao longo dos anos?',
    options: [
      'Que o crescimento é motivo de orgulho e dispensa maiores responsabilidades',
      'Que o crescimento é motivo de alegria, mas também traz responsabilidade e compromisso',
      'Que o crescimento deve ser medido principalmente pela quantidade de recursos disponíveis',
      'Que o crescimento depende exclusivamente dos esforços da geração atual',
      'Que o crescimento torna desnecessária a valorização da história da igreja',
    ],
    correctAnswer: 1,
    explanation: 'A pastoral reconhece o crescimento como motivo de alegria, mas destaca que as bênçãos recebidas devem gerar compromisso, e não acomodação. O crescimento também traz novas responsabilidades diante de Deus.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'Qual deve ser a atitude da nova geração em relação à história da igreja?',
    options: [
      'Preservar apenas as tradições, evitando mudanças e novos desafios',
      'Reconhecer que a responsabilidade pela obra pertence exclusivamente aos irmãos mais antigos',
      'Valorizar a história, conhecer os sacrifícios dos que vieram antes e assumir a missão com fé e dependência do Senhor',
      'Concentrar-se apenas nas conquistas recentes, sem considerar o passado',
      'Aguardar que as gerações anteriores continuem conduzindo todo o trabalho',
    ],
    correctAnswer: 2,
    explanation: 'A nova geração precisa conhecer e valorizar a história da igreja, reconhecer os sacrifícios dos irmãos que vieram antes e compreender que a obra de Deus exige participação ativa, fé, santidade e dependência do Senhor.',
    difficulty: 'medium',
  },
  {
    id: 6,
    question: 'Segundo a pastoral, por que a obra de Deus não pode ser mantida apenas pela tradição?',
    options: [
      'Porque a história da igreja deve ser esquecida para que novas ideias sejam aceitas',
      'Porque as tradições religiosas sempre impedem o crescimento espiritual',
      'Porque somente os primeiros membros possuem capacidade para servir na igreja',
      'Porque cada geração precisa assumir a missão de servir a Deus no seu próprio tempo',
      'Porque o trabalho da igreja depende exclusivamente de recursos e estruturas modernas',
    ],
    correctAnswer: 3,
    explanation: 'A pastoral destaca que conhecer a história é importante, mas não suficiente. Cada geração precisa assumir a missão no tempo presente, enfrentando novos desafios e aproveitando as oportunidades para servir e testemunhar.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question: 'Qual pergunta a pastoral propõe que façamos além de pensar no que recebemos da igreja?',
    options: [
      'O que estamos dispostos a oferecer ao Senhor?',
      'Como podemos garantir que a igreja continue crescendo numericamente?',
      'Quais benefícios podemos receber por participar das atividades?',
      'Como podemos preservar todas as práticas do passado sem mudanças?',
      'Quem deve assumir a responsabilidade pelos novos desafios da igreja?',
    ],
    correctAnswer: 0,
    explanation: 'A pastoral nos chama a sair de uma postura de apenas receber e considerar também nossa disposição para servir. A pergunta proposta é: não apenas o que recebemos da igreja, mas o que estamos dispostos a oferecer ao Senhor.',
    difficulty: 'medium',
  },

  // ---- Difíceis ----
  {
    id: 8,
    question: 'Qual é a relação entre a lembrança do passado e o compromisso com o futuro apresentada na pastoral?',
    options: [
      'A história da igreja deve ser preservada principalmente para manter as mesmas estruturas e práticas de seus primeiros anos',
      'O passado demonstra que a igreja já cumpriu sua missão, permitindo que a geração atual apenas desfrute das conquistas',
      'A lembrança das dificuldades deve servir para evitar novos desafios e responsabilidades',
      'O futuro da igreja depende principalmente de repetir os métodos utilizados pelos primeiros irmãos',
      'A gratidão pelo que Deus realizou no passado deve fortalecer o compromisso da igreja em continuar servindo e testemunhando no presente e no futuro',
    ],
    correctAnswer: 4,
    explanation: 'A pastoral não trata a história como uma simples recordação. A gratidão pelo cuidado de Deus no passado deve produzir compromisso com a missão no presente e confiança para continuar avançando no futuro.',
    difficulty: 'hard',
  },
  {
    id: 9,
    question: 'O que significa afirmar que os primeiros irmãos fizeram muito com pouco porque confiavam em um Deus grande?',
    options: [
      'Que a igreja deve evitar qualquer planejamento, pois a fé torna os recursos desnecessários',
      'Que a realização da obra depende mais da confiança e dependência de Deus do que da quantidade de recursos disponíveis',
      'Que os recursos materiais não possuem nenhuma importância para o trabalho da igreja',
      'Que somente os primeiros membros possuíam a fé necessária para realizar a obra de Deus',
      'Que o crescimento da igreja acontece independentemente do envolvimento das pessoas',
    ],
    correctAnswer: 1,
    explanation: 'A pastoral destaca que os primeiros irmãos serviram mesmo diante de limitações porque confiavam em Deus. Isso não significa desprezar recursos ou planejamento, mas reconhecer que a obra depende, acima de tudo, da graça e do poder do Senhor.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question: 'Qual afirmação melhor resume a mensagem central da pastoral “Até aqui nos ajudou o Senhor”?',
    options: [
      'A igreja deve concentrar seus esforços em preservar as conquistas do passado, pois sua principal missão já foi realizada',
      'O crescimento da igreja depende principalmente da capacidade humana de seus membros e líderes',
      'A história da igreja demonstra que, com fé, dedicação e dependência de Cristo, cada geração deve assumir sua responsabilidade de servir e testemunhar para a glória de Deus',
      'A nova geração deve aguardar que os irmãos mais antigos continuem sustentando a obra até que novos desafios desapareçam',
      'A comemoração dos anos de organização deve ser principalmente uma celebração das conquistas e dos esforços humanos',
    ],
    correctAnswer: 2,
    explanation: 'A pastoral une gratidão pelo passado e compromisso com o futuro. Reconhece que a igreja foi sustentada pela graça e pelo poder de Cristo e chama cada geração a continuar servindo, anunciando o evangelho e testemunhando para a glória de Deus.',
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
