import { ServiceItem, PillarItem, TestimonialItem, FAQItem, TeamMember } from '../types';

export const CLIENT_INFO = {
  name: "CT E Perform",
  legalName: "Centro de Treinamento E Perform",
  founder: "Eduardo Junior",
  instagram: "@ct.eperform",
  instagramUrl: "https://www.instagram.com/ct.eperform/?hl=en",
  phone: "(19) 99597-1292",
  whatsappUrl: "https://wa.me/5519995971292?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20f%C3%ADsica%20e%20conhecer%20o%20CT%20E%20Perform.",
  address: "Rua Ernesto Alves Filho, 65",
  neighborhood: "Jardim Campos Elíseos",
  city: "Campinas",
  state: "SP",
  zip: "13060-057",
  fullAddress: "Rua Ernesto Alves Filho, 65 - Jardim Campos Elíseos, Campinas - SP",
  schedule: {
    weekdaysMorning: "06:00 às 12:00",
    weekdaysAfternoon: "17:00 às 20:00",
    weekend: "Fechado (Atendimento Exclusivo sob Agendamento)",
  },
  wellhubCategory: "Gold Partner",
};

export const PILLARS: PillarItem[] = [
  {
    number: "01",
    title: "Avaliação Biomecânica",
    subtitle: "Mapeamento neuromuscular preciso",
    description: "Analisamos padrões de movimento, assimetrias corporais, amplitude articular e curva de força para direcionar cada treino de forma científica.",
    iconName: "Activity"
  },
  {
    number: "02",
    title: "Periodização Individualizada",
    subtitle: "Planejamento focado em objetivos",
    description: "Zero fichas genéricas. Cada atleta e aluno possui uma planilha única ajustada de acordo com sua rotina, modalidade esportiva e nível atual.",
    iconName: "Target"
  },
  {
    number: "03",
    title: "Treinamento Científico",
    subtitle: "Força, potência e condicionamento",
    description: "Execução orientada com controle de carga, densidade e vetor de força. Otimização de tempo para máxima eficiência biomecânica.",
    iconName: "Dumbbell"
  },
  {
    number: "04",
    title: "Recovery & Prevenção",
    subtitle: "Longevidade articular e muscular",
    description: "Estratégias integradas de recuperação física e prevenção de lesões para manter você treinando com constância e alta performance.",
    iconName: "ShieldCheck"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "strength-conditioning",
    title: "Treinamento de Força & Condicionamento",
    category: "Alta Performance",
    shortDescription: "Desenvolvimento de força máxima, potência muscular e estabilidade articular para hipertrofia funcional e saúde de alto nível.",
    fullDescription: "Nosso programa carro-chefe de Strength & Conditioning combina levantamentos fundamentais, controle de ritmo e vetores de força específicos. Voltado para quem quer evoluir a composição corporal com rendimento atlético de verdade.",
    benefits: [
      "Aumento de massa magra funcional sem sobrecarregar articulações",
      "Monitoramento individual de carga e progressão semanal",
      "Acompanhamento presencial constante por treinadores qualificados",
      "Ambiente exclusivo sem filas de espera em aparelhos"
    ],
    targetAudience: "Adultos exigentes, praticantes de musculação que estagnaram e atletas de diversas modalidades.",
    image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=1000&auto=format&fit=crop",
    badge: "Mais Procurado"
  },
  {
    id: "football-functional",
    title: "Futebol Funcional & Preparação Esportiva",
    category: "Especialidade Esportiva",
    shortDescription: "Treinamento específico de gesto esportivo, aceleração, desaceleração e mudança de direção para praticantes e atletas de futebol.",
    fullDescription: "O futebol exige explosão, capacidade de arrancada, estabilidade de joelho e tornozelo e resistência a sprints repetidos. Nosso módulo de futebol funcional transfere o ganho da sala de força para o campo de jogo.",
    benefits: [
      "Melhora expressiva no tempo de reação e aceleração inicial",
      "Fortalecimento de adutores, isquiotibiais e estabilização de core",
      "Redução drástica no risco de estiramentos e entorses",
      "Exercícios em gramado sintético (Turf) com bola e resistência"
    ],
    targetAudience: "Atletas amadores e profissionais de futebol, society e futsal que querem se destacar fisicamente nas partidas.",
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1000&auto=format&fit=crop",
    badge: "Exclusividade CT"
  },
  {
    id: "functional-conditioning",
    title: "Condicionamento Funcional",
    category: "Saúde & Capacidade Física",
    shortDescription: "Treino dinâmico de mobilidade, agilidade, capacidade cardiorrespiratória e resistência metabólica.",
    fullDescription: "Um treino energizante e altamente técnico focado em preparar o seu corpo para os desafios do dia a dia e dos esportes. Combina kettlebells, ergômetros, peso corporal e exercícios de mobilidade.",
    benefits: [
      "Queima calórica elevada e ganho de capacidade aeróbica",
      "Melhora da postura, mobilidade de quadril e torácica",
      "Treinos dinâmicos com variabilidade de estímulos",
      "Ajustável para todos os níveis de condicionamento"
    ],
    targetAudience: "Pessoas que buscam emagrecimento saudável, disposição, mobilidade e condicionamento físico geral.",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "biomechanics-assessment",
    title: "Avaliação Biomecânica & Análise de Movimento",
    category: "Ciência & Diagnóstico",
    shortDescription: "Diagnóstico inicial completo para mapear desequilíbrios musculares, mobilidade articular e perfil de força.",
    fullDescription: "Antes de iniciar qualquer plano no CT E Perform, realizamos uma avaliação criteriosa. Identificamos encurtamentos, déficits de estabilidade e assimetrias para desenhar o treino perfeito para você.",
    benefits: [
      "Identificação prévia de fatores de risco de lesão",
      "Mapeamento objetivo de amplitudes de movimento",
      "Relatório detalhado para direcionamento dos treinos",
      "Reavaliações periódicas para comprovação de resultados"
    ],
    targetAudience: "Todos os novos alunos, praticantes com histórico de dores ou atletas em início de temporada.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop",
    badge: "Incluso no Início"
  },
  {
    id: "injury-prevention-rehab",
    title: "Reabilitação & Prevenção de Lesões",
    category: "Saúde Articular",
    shortDescription: "Trabalho direcionado para fortalecimento de ligamentos, coluna, ombros e joelhos pós-fisioterapia.",
    fullDescription: "A ponte perfeita entre a fisioterapia clínica e o retorno seguro aos treinos intensos. Atuamos na reconstrução de força muscular e controle motor para devolver sua confiança corporal.",
    benefits: [
      "Transição segura pós-tratamento fisioterapêutico",
      "Fortalecimento do complexo do joelho (LCA, patela) e ombro",
      "Alívio e prevenção de dores crônicas nas costas e quadril",
      "Supervisão direta com carga controlada milimetricamente"
    ],
    targetAudience: "Pessoas que saíram de lesões recentes ou que sentem incômodos articulares recorrentes ao treinar.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "1",
    author: "Gabriel Mendonça",
    role: "Atleta Amador de Futebol Society",
    modality: "Futebol Funcional",
    quote: "Depois que comecei a fazer a preparação de futebol funcional com o Eduardo no CT E Perform, parei de ter estiramento na coxa. Minha arrancada nos jogos melhorou muito e aguento os 60 minutos sem cansar.",
    rating: 5,
    highlight: "Zero lesões e mais explosão nos jogos"
  },
  {
    id: "2",
    author: "Mariana Alencar",
    role: "Empresária",
    modality: "Treinamento de Força & Wellhub Gold",
    quote: "O CT E Perform é um achado em Campinas! Não tem aquela poluição visual de academias cheias. É atendimento de personal mesmo, com agendamento, ambiente super limpo e acompanhamento sério.",
    rating: 5,
    highlight: "Ambiente exclusivo e atendimento técnico"
  },
  {
    id: "3",
    author: "Lucas Silveira",
    role: "Corredor de Rua",
    modality: "Condicionamento & Biomecânica",
    quote: "A avaliação biomecânica identificou uma assimetria no meu quadril que estava me dando dor no joelho. Corrigimos nos treinos de força e baixei meu tempo nos 10km em 3 minutos sem dor.",
    rating: 5,
    highlight: "Fim das dores no joelho após avaliação"
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "Eduardo Junior",
    role: "Fundador & Head Coach",
    cref: "Eduardo Junior — Especialista em Performance",
    specialties: [
      "Biomecânica Aplicada",
      "Preparação Física Esportiva",
      "Treinamento de Força & Potência",
      "Futebol Funcional"
    ],
    bio: "Idealizador do Centro de Treinamento E Perform em Campinas. Com sólida vivência prática e fundamentação científica, Eduardo coordena a metodologia de avaliação e periodização do CT, garantindo que cada aluno receba um plano verdadeiramente individualizado.",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1000&auto=format&fit=crop"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Como funciona o agendamento no CT E Perform?",
    answer: "Trabalhamos com turmas reduzidas e agendamento prévio. Isso garante que você treine sem aglomeração, com espaço livre nos equipamentos e acompanhamento próximo do treinador em cada exercício.",
    category: "Agendamento"
  },
  {
    question: "O CT E Perform aceita Wellhub (antigo Gympass)?",
    answer: "Sim! Somos parceiros oficiais do Wellhub no plano Gold. Você pode realizar o check-in na plataforma e agendar seus horários de treino presencial conosco pelo WhatsApp.",
    category: "Wellhub / Gympass"
  },
  {
    question: "Qual o horário de funcionamento do CT em Campinas?",
    answer: "Funcionamos de Segunda a Sexta-feira em dois períodos: das 06:00 às 12:00 no período da manhã, e das 17:00 às 20:00 no período da tarde/noite.",
    category: "Estrutura"
  },
  {
    question: "Preciso ter experiência prévia para treinar no CT?",
    answer: "Não! Todos os treinos são adaptados ao seu nível atual através da nossa Avaliação Biomecânica Inicial. Atendemos desde iniciantes até atletas de alta performance.",
    category: "Metodologia"
  },
  {
    question: "Onde fica localizado o Centro de Treinamento?",
    answer: "Estamos localizados na Rua Ernesto Alves Filho, 65 — Jardim Campos Elíseos, Campinas - SP (CEP 13060-057), com fácil acesso e ambiente seguro.",
    category: "Estrutura"
  },
  {
    question: "O que é o módulo de Futebol Funcional?",
    answer: "É uma metodologia específica de preparação física para atletas de futebol amadores ou profissionais, focada em aceleração, mudança de direção, estabilidade articular e resistência de alta intensidade em pista sintética.",
    category: "Metodologia"
  }
];
