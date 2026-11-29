import React from 'react';
import { Cpu, Gauge, ShieldAlert, BarChart3 } from 'lucide-react';

export const Technology: React.FC = () => {
  const techFeatures = [
    {
      title: "Volume e intensidade",
      description: "Cargas, repetições e intervalos ajudam a acompanhar a demanda de cada sessão.",
      icon: Gauge,
      code: "SPEC-01"
    },
    {
      title: "Amplitude de movimento",
      description: "Observamos a mobilidade necessária para movimentos como agachamentos, corridas e saltos.",
      icon: BarChart3,
      code: "SPEC-02"
    },
    {
      title: "Padrões de execução",
      description: "Analisamos o controle corporal durante a realização dos exercícios.",
      icon: Cpu,
      code: "SPEC-03"
    },
    {
      title: "Diferenças entre os lados",
      description: "Observamos assimetrias funcionais que podem orientar a seleção de exercícios.",
      icon: ShieldAlert,
      code: "SPEC-04"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text & Technical Spec Sheet */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
              PARÂMETROS DE AVALIAÇÃO
            </span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight leading-tight">
              O que acompanha <span className="text-emerald-700">sua evolução</span>
            </h2>
            
            <p className="text-base sm:text-lg font-sans text-slate-600 leading-relaxed">
              A observação de variáveis físicas permite comparar o desempenho ao longo do programa e orientar os ajustes do treino.
            </p>

            {/* Technical Specification List (Linhas de Especificação com Régua) */}
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200 pt-2">
              {techFeatures.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div key={tech.code} className="py-4 flex items-start gap-4">
                    <div className="w-8 h-8 bg-brand-ink text-brand-signal flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-slate-900 uppercase">{tech.title}</span>
                        <span className="text-[10px] font-mono text-emerald-800 bg-slate-100 px-1.5 py-0.5">{tech.code}</span>
                      </div>
                      <p className="text-xs font-sans text-slate-600 leading-relaxed">
                        {tech.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image with Calibration Crosshairs */}
          <div className="lg:col-span-6">
            <div className="relative crosshair-corner border border-slate-300 bg-slate-900 text-white shadow-elevated group">
              <img
                src="/images/content/technology-1280.webp"
                srcSet="/images/content/technology-640.webp 640w, /images/content/technology-1280.webp 1280w"
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt="Avaliação Biomecânica e Monitoramento de Carga"
                loading="lazy"
                width="1000"
                height="700"
                className="w-full h-[380px] sm:h-[460px] object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 grayscale-[15%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/20 to-transparent"></div>
              
              <div className="absolute top-4 right-4 px-3 py-1 bg-brand-ink text-brand-signal text-xs font-mono font-bold uppercase">
                ANÁLISE / 04
              </div>

              <div className="absolute bottom-6 left-6 right-6 p-4 bg-brand-ink/95 border border-slate-800 space-y-1 font-mono">
                <p className="text-[10px] text-brand-signal font-bold uppercase tracking-wider">REFERÊNCIA INICIAL</p>
                <p className="text-sm font-bold text-white uppercase font-display">Análise de movimento</p>
                <p className="text-xs text-slate-400 font-sans">Registro das condições físicas de partida.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
