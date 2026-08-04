import React from 'react';

export const HeroSpecBar: React.FC = () => {
  const specs = [
    { label: 'ATENDIMENTO', value: '100% Por Agendamento' },
    { label: 'DIAGNÓSTICO', value: 'Avaliação Biomecânica', highlight: true },
    { label: 'SUPERVISÃO', value: 'Eduardo Junior (Head Coach)' },
    { label: 'CONVÊNIO', value: 'Wellhub Gold Partner', accent: true },
  ];

  return (
    <section className="bg-brand-ink text-white border-b border-brand-border-dark py-6 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-slate-800 font-mono text-xs">
          {specs.map((spec, idx) => (
            <div key={idx} className="space-y-1 md:px-6 first:pl-0 last:pr-0">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold">
                {spec.label}
              </span>
              <span
                className={`font-bold block text-sm ${
                  spec.highlight
                    ? 'text-brand-signal'
                    : spec.accent
                    ? 'text-emerald-400'
                    : 'text-white'
                }`}
              >
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
