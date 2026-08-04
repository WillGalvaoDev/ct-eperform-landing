import React from 'react';
import { PILLARS } from '../data/mockData';
import { Activity, Target, Dumbbell, ShieldCheck } from 'lucide-react';

export const Methodology: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Activity': return <Activity className="w-5 h-5 text-emerald-700" />;
      case 'Target': return <Target className="w-5 h-5 text-emerald-700" />;
      case 'Dumbbell': return <Dumbbell className="w-5 h-5 text-emerald-700" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-700" />;
      default: return <Activity className="w-5 h-5 text-emerald-700" />;
    }
  };

  return (
    <section id="metodologia" className="py-24 lg:py-32 bg-brand-paper relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Technical Section Header */}
        <div className="max-w-3xl space-y-2 mb-20">
          <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
            03 / PROTOCOLO E SEQUÊNCIA TÉCNICA
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight">
            Como Funciona a <span className="text-emerald-700">Metodologia E Perform</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
            Um sistema estruturado em 4 etapas sequenciais que transforma a maneira como seu corpo produz força, estabilidade e aceleração.
          </p>
        </div>

        {/* 4 Step Scoreboard Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className="p-8 bg-white border border-slate-200 flex flex-col justify-between space-y-6 relative group hover:border-emerald-600 shadow-subtle transition-all duration-300"
            >
              {/* Scoreboard Numeral & Icon */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-4xl font-mono font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {pillar.number}
                </span>
                <div className="w-9 h-9 bg-brand-ink text-brand-signal flex items-center justify-center">
                  {getIcon(pillar.iconName)}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-widest block">
                  ETAPA {pillar.number}
                </span>
                <h3 className="text-xl font-display uppercase font-bold text-slate-900 leading-tight">
                  {pillar.title}
                </h3>
                <p className="text-xs font-mono text-slate-500">
                  {pillar.subtitle}
                </p>
                <p className="text-sm font-sans text-slate-600 leading-relaxed pt-2">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
