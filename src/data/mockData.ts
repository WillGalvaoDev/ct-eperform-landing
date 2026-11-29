import { ServiceItem, PillarItem, FAQItem, TeamMember } from '../types';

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
    title: "Avaliação inicial",
    subtitle: "Ponto de partida",
    description: "Identificamos capacidades físicas, limitações de movimento e necessidades relacionadas ao objetivo do aluno.",
    iconName: "Activity"
  },
  {
    number: "02",
    title: "Planejamento",
    subtitle: "Organização dos estímulos",
    description: "Definimos exercícios, frequência e progressão considerando a rotina e o nível de preparo atual.",
    iconName: "Target"
  },
  {
    number: "03",
    title: "Execução do treino",
    subtitle: "Técnica e progressão",
    description: "Orientamos os movimentos e ajustamos cargas, repetições e intervalos conforme a resposta do aluno.",
    iconName: "Dumbbell"
  },
  {
    number: "04",
    title: "Recuperação",
    subtitle: "Continuidade do programa",
    description: "Equilibramos esforço e descanso e incorporamos exercícios de mobilidade conforme a necessidade.",
    iconName: "ShieldCheck"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "strength-conditioning",
    title: "Treinamento de Força e Condicionamento",
    category: "Força e potência",
    shortDescription: "Desenvolvimento de força, potência e resistência muscular para a prática esportiva e as atividades do dia a dia.",
    fullDescription: "O programa combina exercícios resistidos e movimentos multiarticulares, com progressão de carga e estímulos adequados ao objetivo físico de cada praticante.",
    benefits: [
      "Desenvolvimento de força e massa muscular",
      "Exercícios de potência e estabilidade",
      "Progressão de cargas e repetições",
      "Aprimoramento da técnica de levantamento"
    ],
    targetAudience: "Adultos que buscam força e composição corporal e atletas que precisam desenvolver sua capacidade muscular.",
    image: "/images/content/service-1-1280.webp",
    badge: "Força muscular"
  },
  {
    id: "football-functional",
    title: "Futebol Funcional e Preparação Esportiva",
    category: "Preparação para o jogo",
    shortDescription: "Exercícios voltados à aceleração, frenagem, mudança de direção e resistência aos esforços repetidos do futebol.",
    fullDescription: "O programa trabalha as demandas físicas das partidas, combinando exercícios de força com movimentos de campo, deslocamentos curtos e estímulos de velocidade.",
    benefits: [
      "Treino de arrancadas e desacelerações",
      "Fortalecimento de adutores e musculatura posterior da coxa",
      "Exercícios de equilíbrio e controle nas mudanças de direção",
      "Atividades em pista sintética com bola e resistência"
    ],
    targetAudience: "Praticantes amadores e atletas de futebol, society e futsal.",
    image: "/images/content/service-2-1280.webp",
    badge: "Futebol"
  },
  {
    id: "functional-conditioning",
    title: "Condicionamento Funcional",
    category: "Resistência e mobilidade",
    shortDescription: "Exercícios para desenvolver capacidade cardiorrespiratória, coordenação e mobilidade.",
    fullDescription: "Sessões que combinam exercícios com peso corporal, kettlebells, ergômetros e movimentos funcionais para ampliar a capacidade de sustentar esforços físicos.",
    benefits: [
      "Desenvolvimento da resistência aeróbica",
      "Exercícios de mobilidade de quadril e coluna torácica",
      "Trabalho de coordenação e equilíbrio",
      "Intensidade ajustada ao nível de condicionamento"
    ],
    targetAudience: "Pessoas que buscam mais disposição, mobilidade e condicionamento geral.",
    image: "/images/content/service-3-1280.webp"
  },
  {
    id: "biomechanics-assessment",
    title: "Avaliação Biomecânica e Análise de Movimento",
    category: "Avaliação física",
    shortDescription: "Observação dos padrões de movimento, mobilidade articular e diferenças funcionais entre os lados do corpo.",
    fullDescription: "A avaliação reúne informações sobre a execução dos movimentos e o perfil físico do aluno para orientar a seleção de exercícios e estabelecer referências para comparações futuras.",
    benefits: [
      "Observação de limitações de movimento",
      "Avaliação da amplitude articular",
      "Registro de referências para o planejamento",
      "Comparação do desempenho em reavaliações"
    ],
    targetAudience: "Novos alunos e atletas que desejam conhecer suas condições físicas de partida.",
    image: "/images/content/service-4-1280.webp",
    badge: "Avaliação inicial"
  },
  {
    id: "injury-prevention-rehab",
    title: "Retorno ao Treino e Prevenção de Lesões",
    category: "Função musculoesquelética",
    shortDescription: "Fortalecimento e retomada progressiva dos exercícios após a alta ou liberação do profissional de saúde.",
    fullDescription: "O programa auxilia na recuperação da capacidade física para voltar a treinar, respeitando as orientações clínicas e as limitações individuais. Não substitui fisioterapia ou tratamento médico.",
    benefits: [
      "Progressão gradual do esforço",
      "Fortalecimento muscular direcionado",
      "Exercícios de estabilidade e controle motor",
      "Adaptação de movimentos às limitações existentes"
    ],
    targetAudience: "Pessoas liberadas para retomar o exercício após uma lesão ou tratamento fisioterapêutico.",
    image: "/images/content/service-5-1280.webp"
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "Eduardo Junior",
    role: "Fundador e treinador",
    cref: "Eduardo Junior — Especialista em Performance",
    specialties: [
      "Biomecânica aplicada",
      "Preparação física esportiva",
      "Força e potência",
      "Futebol funcional"
    ],
    bio: "Eduardo Junior fundou o CT E Perform e coordena as avaliações físicas, o planejamento dos programas e a orientação dos treinos. Sua atuação reúne preparação esportiva, treinamento de força e análise de movimento.",
    image: "/images/content/team-1280.webp"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Como reservo um horário?",
    answer: "Entre em contato pelo WhatsApp para consultar a disponibilidade. As sessões são realizadas em grupos reduzidos, mediante agendamento.",
    category: "Agendamento"
  },
  {
    question: "Posso utilizar meu plano Wellhub?",
    answer: "Sim. O CT aceita o plano Gold. Confirme a elegibilidade no aplicativo e reserve seu horário pelo WhatsApp.",
    category: "Wellhub / Gympass"
  },
  {
    question: "Quais são os horários de atendimento?",
    answer: "De segunda a sexta-feira, das 6h às 12h e das 17h às 20h.",
    category: "Estrutura"
  },
  {
    question: "Preciso ter experiência para começar?",
    answer: "Não. A avaliação inicial orienta a escolha dos exercícios de acordo com seu nível de preparo, inclusive para iniciantes.",
    category: "Metodologia"
  },
  {
    question: "Onde fica o CT E Perform?",
    answer: "Na Rua Ernesto Alves Filho, 65, Jardim Campos Elíseos, Campinas – SP, CEP 13060-057.",
    category: "Estrutura"
  },
  {
    question: "Como funciona o treino de futebol funcional?",
    answer: "São exercícios fora da rotina de jogo voltados às exigências físicas do futebol, como velocidade, frenagem e resistência a esforços repetidos.",
    category: "Metodologia"
  }
];
