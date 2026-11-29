import { Activity, Target, Dumbbell, ShieldCheck, type LucideIcon } from 'lucide-react';
import { PILLARS } from '../data/mockData';

const pillarIcons: Partial<Record<string, LucideIcon>> = {
  Activity,
  Target,
  Dumbbell,
  ShieldCheck,
};

export function Methodology() {
  return (
    <section id="metodologia" aria-labelledby="methodology-heading" className="redesign-section">
      <div className="redesign-container">
        <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-2 md:items-center md:gap-10">
          <h2 id="methodology-heading" className="redesign-heading text-brand-ink">
            Da avaliação à <span className="text-emerald-800">evolução física</span>
          </h2>
          <p className="redesign-intro max-w-lg md:border-l-2 md:border-lime-400 md:pl-6">
            O programa segue quatro etapas que orientam a escolha dos exercícios, a progressão e os períodos de recuperação.
          </p>
        </div>

        <ol role="list" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-9">
          {PILLARS.map((pillar, index) => {
            const Icon = pillarIcons[pillar.iconName] ?? Activity;
            const first = index === 0;

            return (
              <li key={pillar.number} className="relative lg:after:absolute lg:after:left-1/2 lg:after:top-full lg:after:h-7 lg:after:w-[calc(100%+1.25rem)] lg:after:rounded-b-[2rem] lg:after:border-b lg:after:border-l lg:after:border-r lg:after:border-lime-400 lg:last:after:hidden">
                <div className={`redesign-card h-full border px-5 pb-6 pt-5 sm:px-6 ${first ? 'border-emerald-800 bg-gradient-to-br from-brand-forest to-brand-ink text-white' : 'border-brand-border bg-white'}`}>
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <span aria-hidden="true" className={`font-display text-4xl font-black italic tabular-nums ${first ? 'text-brand-signal' : 'text-brand-forest'}`}>
                      {pillar.number}
                    </span>
                    <Icon aria-hidden="true" className={`size-8 ${first ? 'text-brand-signal' : 'text-emerald-800'}`} />
                  </div>
                  <h3 className="font-display text-xl font-black italic leading-tight">{pillar.title}</h3>
                  <p className={`mt-2 text-sm font-semibold ${first ? 'text-lime-100' : 'text-emerald-800'}`}>
                    {pillar.subtitle}
                  </p>
                  <p className={`mt-3 text-base leading-relaxed ${first ? 'text-white' : 'text-brand-body'}`}>
                    {pillar.description}
                  </p>
                </div>
                <span aria-hidden="true" className="absolute -bottom-2 left-1/2 z-10 hidden size-3.5 -translate-x-1/2 rounded-full border-2 border-brand-forest bg-brand-signal ring-2 ring-white lg:block" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
