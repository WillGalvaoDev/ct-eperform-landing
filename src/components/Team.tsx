import React from 'react';
import { TEAM, CLIENT_INFO } from '../data/mockData';
import { ShieldCheck, MessageSquare } from 'lucide-react';

export const Team: React.FC = () => {
  const leader = TEAM[0];

  return (
    <section id="equipe" className="py-24 lg:py-32 bg-brand-paper relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Leader Photo Column with Calibration Crosshairs */}
          <div className="lg:col-span-5">
            <div className="relative crosshair-corner border border-slate-300 bg-slate-900 text-white shadow-elevated group">
              <img
                src={leader.image}
                alt={leader.name}
                loading="lazy"
                width="800"
                height="1000"
                className="w-full h-[400px] sm:h-[480px] object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-95 grayscale-[10%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-transparent to-transparent"></div>
              
              <div className="absolute top-4 right-4 px-3 py-1 bg-brand-ink text-brand-signal text-xs font-mono font-bold uppercase">
                HEAD COACH / CREF
              </div>

              <div className="absolute bottom-6 left-6 right-6 p-4 bg-brand-ink/95 border border-slate-800 space-y-1 font-mono">
                <span className="text-[10px] text-brand-signal font-bold uppercase tracking-widest block">
                  LIDERANÇA TÉCNICA
                </span>
                <h3 className="text-xl font-display font-bold uppercase text-white">
                  {leader.name}
                </h3>
                <p className="text-xs text-slate-400 font-sans">
                  Idealizador da Metodologia CT E Perform
                </p>
              </div>
            </div>
          </div>

          {/* Leader Info Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
              07 / LIDERANÇA TÉCNICA E RESPONSABILIDADE
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight">
              Supervisão de Quem <span className="text-emerald-700">Entende de Performance</span>
            </h2>

            <p className="text-slate-700 font-sans leading-relaxed text-base sm:text-lg">
              {leader.bio}
            </p>

            {/* Specialties Matrix */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                ÁREAS DE DOMÍNIO TÉCNICO:
              </h3>
              <div className="flex flex-wrap gap-2.5 font-mono">
                {leader.specialties.map((spec, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-white border border-slate-300 text-xs font-bold text-slate-800 flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{spec}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Quote Technical Statement */}
            <div className="p-6 bg-white border-l-4 border-emerald-700 border border-slate-200 space-y-2">
              <p className="text-sm font-sans italic text-slate-800 leading-relaxed">
                "Não prescrevemos exercícios por moda. Cada movimento deve ter um propósito claro de ganhos funcionais e proteção articular para a sua rotina."
              </p>
              <p className="text-xs font-mono font-bold text-emerald-800 uppercase">
                — Eduardo Junior, Head Coach & Fundador
              </p>
            </div>

            {/* Contact Action */}
            <div className="pt-4 font-mono">
              <a
                href={CLIENT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-brand-ink text-brand-signal hover:bg-slate-900 text-xs font-bold uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-emerald-600 min-h-[44px] transition-all border-b-2 border-brand-signal"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Conversar com a Equipe no WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
