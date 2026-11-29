import { ArrowRight } from 'lucide-react';
import { CLIENT_INFO } from '../data/mockData';

const audiences = [
  {
    title: 'Atletas e esportistas',
    subtitle: 'Futebol, lutas e corrida',
    description: 'Para quem precisa desenvolver capacidades físicas exigidas pela sua modalidade e se preparar para treinos e competições.',
    tag: 'Preparação esportiva',
    image: '/images/redesign/audience-athlete.webp',
  },
  {
    title: 'Adultos ativos',
    subtitle: 'Saúde, força e composição corporal',
    description: 'Para quem deseja ganhar força, melhorar o condicionamento ou retomar uma rotina regular de exercícios.',
    tag: 'Aptidão física',
    image: '/images/redesign/audience-active.webp',
  },
  {
    title: 'Pós-reabilitação',
    subtitle: 'Joelho, coluna, ombro e tornozelo',
    description: 'Para quem recebeu liberação profissional após uma lesão e precisa retomar os exercícios de forma gradual.',
    tag: 'Retorno ao treino',
    image: '/images/redesign/audience-recovery.webp',
  },
  {
    title: 'Alunos Wellhub Gold',
    subtitle: 'Acesso pelo Wellhub',
    description: 'Para beneficiários que desejam utilizar seu plano no CT. Consulte a elegibilidade e os horários disponíveis.',
    tag: 'Benefício corporativo',
    image: '/images/wellhub-gold-badge.svg',
    isWellhub: true,
  },
];

export function TargetAudience() {
  return (
    <section id="publico" aria-labelledby="audience-heading" className="redesign-section pt-8 lg:pt-10">
      <div className="redesign-container">
        <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-2 md:items-center md:gap-10">
          <h2 id="audience-heading" className="redesign-heading text-brand-ink">
            Para quem é o <span className="text-emerald-800">CT E Perform?</span>
          </h2>
          <p className="redesign-intro max-w-lg md:border-l-2 md:border-lime-400 md:pl-6">
            Da preparação para competições à retomada da atividade física, atendemos pessoas em diferentes estágios de treinamento.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(item => (
            <article key={item.title} className="redesign-card flex flex-col overflow-hidden border border-lime-400/60 bg-white">
              <div className="relative aspect-[2/1] overflow-hidden bg-brand-ink after:absolute after:inset-x-0 after:bottom-0 after:h-3 after:bg-white after:[clip-path:polygon(0_100%,100%_0,100%_100%)]">
                {item.isWellhub ? (
                  <div className="grid h-full place-items-center bg-[radial-gradient(ellipse_at_center,_#256b27,_#0a130f_75%)] p-5">
                    <img src={item.image} alt="Selo de parceiro Wellhub Gold" width={240} height={60} className="h-auto max-w-full" loading="lazy" decoding="async" />
                  </div>
                ) : (
                  <img src={item.image} alt="" className="size-full object-cover" loading="lazy" decoding="async" />
                )}
              </div>
              <div className="flex grow flex-col px-5 pb-4 pt-3">
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wide text-emerald-800">{item.tag}</p>
                <h3 className="font-display text-xl font-black leading-tight">{item.title}</h3>
                <p className="mt-2 text-sm font-medium text-brand-body">{item.subtitle}</p>
                <p className="mb-3 mt-3 text-base leading-relaxed text-brand-body">{item.description}</p>
                <a
                  href={CLIENT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Saber mais sobre atendimento para ${item.title.toLocaleLowerCase('pt-BR')}`}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-sm font-mono text-sm font-bold uppercase text-brand-forest underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  Saber mais <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
