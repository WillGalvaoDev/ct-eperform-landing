import React from 'react';
import { Trophy, Activity, HeartPulse, ShieldCheck, ArrowRight } from 'lucide-react';
import { CLIENT_INFO } from '../data/mockData';

export const TargetAudience: React.FC = () => {
  const audiences = [
    {
      num: "01",
      title: "Atletas & Praticantes de Esportes",
      subtitle: "Futebol, Lutas, Corrida & Endurance",
      description: "Aceleração, mudança de direção estável e redução de lesões musculares recorrentes em campo ou pista.",
      icon: Trophy,
      tag: "Futebol Funcional & Potência",
    },
    {
      num: "02",
      title: "Adultos & Praticantes Exigentes",
      subtitle: "Saúde, Composição Corporal & Força",
      description: "Treino técnico orientado com acompanhamento direto, longe de academias cheias e rotinas genéricas.",
      icon: Activity,
      tag: "Strength & Conditioning",
    },
    {
      num: "03",
      title: "Pós-Reabilitação & Dores Crônicas",
      subtitle: "Joelho, Coluna, Ombro & Tornozelo",
      description: "Fortalecimento pós-fisioterapia e transição segura para treinar sem incômodos nem limitações.",
      icon: HeartPulse,
      tag: "Reconstrução Biomecânica",
    },
    {
      num: "04",
      title: "Alunos Wellhub Gold+",
      subtitle: "Acesso Premium em Campinas",
      description: "Check-in na plataforma Wellhub (Gympass Gold) para agendar atendimento individualizado presencial.",
      icon: ShieldCheck,
      tag: "Wellhub Gold Partner",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
              02 / ESCAULAÇÃO DE ATENDIMENTO
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight">
              Para Quem É o <span className="text-emerald-700">CT E Perform?</span>
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-sm font-sans leading-relaxed">
            Desenvolvido para pessoas que exigem supervisão profissional qualificada focada em performance real e proteção articular.
          </p>
        </div>

        {/* Tabular Roster List (Escalação com Régua Técnica) */}
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {audiences.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.num}
                className="py-8 px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-slate-50 transition-colors group"
              >
                {/* Number & Icon */}
                <div className="lg:col-span-1 flex items-center gap-3">
                  <span className="text-2xl font-mono font-bold text-slate-500 group-hover:text-emerald-800 transition-colors">
                    {item.num}
                  </span>
                  <div className="w-8 h-8 bg-brand-ink text-brand-signal flex items-center justify-center shrink-0">
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                {/* Title & Tag */}
                <div className="lg:col-span-4 space-y-1">
                  <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-wider block">
                    {item.tag}
                  </span>
                  <h3 className="text-xl font-bold font-display uppercase text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500">
                    {item.subtitle}
                  </p>
                </div>

                {/* Description */}
                <div className="lg:col-span-5 text-sm text-slate-600 font-sans leading-relaxed">
                  {item.description}
                </div>

                {/* Action CTA */}
                <div className="lg:col-span-2 flex justify-start lg:justify-end">
                  <a
                    href={CLIENT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-900 hover:text-emerald-800 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600 py-2 min-h-[44px]"
                  >
                    <span>SABER MAIS</span>
                    <ArrowRight className="w-4 h-4 text-emerald-700" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
