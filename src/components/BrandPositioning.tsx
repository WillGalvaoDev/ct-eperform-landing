import React from 'react';
import { Check, X } from 'lucide-react';

export const BrandPositioning: React.FC = () => {
  return (
    <section id="posicionamento" className="py-24 lg:py-32 bg-brand-paper relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Technical Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
            MODELO DE ATENDIMENTO
          </span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight leading-tight">
            Além da academia convencional. <span className="text-emerald-700">Um centro de treinamento.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed max-w-2xl">
            Horários reservados e grupos reduzidos permitem que o treinador acompanhe de perto a execução dos exercícios e os ajustes necessários em cada sessão.
          </p>
        </div>

        {/* Technical Specification Matrix (Ficha Técnica Comparativa) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Traditional Model Column */}
          <div className="lg:col-span-5 p-8 bg-white border border-slate-300 space-y-6 shadow-subtle">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-700">
                ACADEMIA CONVENCIONAL
              </span>
              <span className="text-xs font-mono text-slate-500">TREINO AUTÔNOMO</span>
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 font-sans">
              Rotina de treino com maior autonomia do aluno
            </h3>

            <div className="space-y-4 text-sm font-sans text-slate-600 divide-y divide-slate-100">
              {[
                'Possibilidade de espera por equipamentos nos horários de pico',
                'Rotinas de exercícios frequentemente padronizadas',
                'Orientação compartilhada entre vários praticantes',
                'Frequência de reavaliação variável',
                'Organização do treino a cargo do próprio aluno'
              ].map((item, idx) => (
                <div key={idx} className="pt-3 flex items-start gap-3">
                  <span className="w-4 h-4 bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5" aria-hidden="true">
                    <X className="w-3 h-3" />
                  </span>
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CT E Perform Method Column (Zona de Alto Compromisso) */}
          <div className="lg:col-span-7 p-8 sm:p-10 bg-brand-ink text-white border border-brand-border-dark technical-grid-dark shadow-elevated space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-signal">
                CT E PERFORM
              </span>
              <span className="text-xs font-mono text-emerald-400">TREINO ORIENTADO</span>
            </div>
            
            <h3 className="text-2xl font-display uppercase font-bold text-white leading-snug">
              Sessões planejadas e acompanhadas
            </h3>

            <div className="space-y-4 text-sm sm:text-base font-sans text-slate-200 divide-y divide-slate-800/80">
              {[
                'Vagas organizadas por horário de atendimento',
                'Avaliação física antes da definição do programa',
                'Exercícios selecionados conforme a necessidade do aluno',
                'Orientação presencial sobre técnica e execução',
                'Ajustes de acordo com a resposta ao treinamento'
              ].map((item, idx) => (
                <div key={idx} className="pt-3 flex items-start gap-3">
                  <span className="w-5 h-5 bg-brand-signal text-brand-ink flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-medium leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
