export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  targetAudience: string;
  image: string;
  badge?: string;
}

export interface PillarItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  modality: string;
  quote: string;
  rating: number;
  highlight: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Agendamento' | 'Wellhub / Gympass' | 'Metodologia' | 'Estrutura';
}

export interface TeamMember {
  name: string;
  role: string;
  cref?: string;
  specialties: string[];
  bio: string;
  image: string;
}
