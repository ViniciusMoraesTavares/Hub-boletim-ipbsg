export interface Society {
  /** Identificador curto e estável (usado em âncoras e keys). */
  id: string;
  name: string;
  /** Sigla exibida nos cards e filtros. */
  acronym: string;
  logo: string;
  description: string[];
  mission: string;
  instagram?: string;
}

export const societies: Society[] = [
  {
    id: 'ucp',
    name: 'União da Crianças Presbiterianas',
    acronym: 'UCP',
    logo: '/images/ucp_logo_convert.webp',
    description: [
      `A UCP da IPB.SG dedica-se ao ensino bíblico das crianças, proporcionando momentos de aprendizado, adoração e convivência cristã desde cedo. As atividades são planejadas para estimular a fé, a criatividade e a amizade, com músicas, brincadeiras e desafios que fortalecem o amor a Deus e ao próximo.`,
      `Nosso foco é desenvolver líderes servos para a igreja e a sociedade, formando crianças com caráter cristão e uma compreensão sólida da Palavra de Deus. A UCP busca que cada criança se sinta parte da comunidade da igreja, aprendendo a viver com integridade e compaixão.`,
    ],
    mission:
      'Edificar a fé das crianças, promover comunhão, ensinar princípios bíblicos de maneira lúdica e formar futuros líderes para o serviço de Cristo.',
    instagram: 'https://www.instagram.com/ucp.ipbsg/?hl=pt-br',
  },
  {
    id: 'upa',
    name: 'União Presbiteriana de Adolescentes',
    acronym: 'UPA',
    logo: '/images/upa_logo_convert.webp',
    description: [
      `A UPA da IPB.SG é dedicada a adolescentes que desejam crescer espiritualmente e desenvolver amizade e comunhão dentro da igreja. As atividades incentivam estudo bíblico, oração, participação em projetos e eventos que fortalecem a fé dos jovens.`,
      `A sociedade promove liderança jovem, senso de responsabilidade e engajamento em ações de serviço à igreja e à comunidade. A UPA visa preparar os adolescentes para viverem de forma íntegra e ativa na vida cristã, cultivando princípios bíblicos em todas as áreas de suas vidas.`,
    ],
    mission:
      'Formar adolescentes comprometidos com Cristo, fortalecendo o conhecimento da Bíblia, a oração, o amor à igreja e a responsabilidade social.',
    instagram: 'https://www.instagram.com/upa_sg/?hl=pt-br',
  },
  {
    id: 'ump',
    name: 'União de Mocidade Presbiteriana',
    acronym: 'UMP',
    logo: '/images/ump_logo_convert.webp',
    description: [
      `A UMP da IPB.SG reúne jovens adultos que desejam crescer em fé, caráter e liderança dentro da igreja. A sociedade oferece estudos bíblicos, reuniões, projetos sociais e eventos que incentivam a maturidade espiritual e a comunhão entre os membros.`,
      `O objetivo da UMP é formar jovens líderes comprometidos com o serviço de Deus e com a edificação da igreja. Os participantes são incentivados a aplicar a Palavra de Deus no dia a dia, desenvolver relacionamentos saudáveis e atuar em ministérios e projetos da congregação.`,
    ],
    mission:
      'Promover maturidade espiritual, liderança responsável e engajamento cristão ativo na vida da igreja e da comunidade.',
    instagram: 'https://www.instagram.com/ump.ipbsg/?hl=pt-br',
  },
  {
    id: 'saf',
    name: 'Sociedade Auxiliadora Feminina',
    acronym: 'SAF',
    logo: '/images/saf_logo_convert.webp',
    description: [
      `A SAF da IPB.SG é voltada para mulheres que desejam servir, estudar a Bíblia e fortalecer a comunhão dentro da igreja. A sociedade promove encontros, estudos e projetos que estimulam o crescimento espiritual, a amizade e a participação ativa na vida congregacional.`,
      `Além disso, a SAF desenvolve ações de serviço à comunidade, incentivando as mulheres a exercerem seu papel cristão em diferentes contextos. O objetivo é criar um espaço de apoio, aprendizado e fortalecimento da fé, preparando líderes femininas para servir com amor e dedicação.`,
    ],
    mission:
      'Fomentar estudo bíblico, comunhão feminina, serviço comunitário e desenvolvimento espiritual, fortalecendo o papel das mulheres na igreja e na sociedade.',
  },
];
