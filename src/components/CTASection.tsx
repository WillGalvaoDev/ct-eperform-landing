import React from 'react';
import { CLIENT_INFO } from '../data/mockData';
import { MessageSquare, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-brand-ink text-white relative overflow-hidden technical-grid-dark border-t border-b border-brand-border-dark">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="p-8 sm:p-14 bg-slate-900/90 border border-brand-border-dark shadow-elevated text-center sm:text-left space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-950 text-brand-signal font-mono text-xs font-bold uppercase border border-slate-700">
                <ShieldCheck className="w-4 h-4" />
                <span>AGENDAMENTO PRESENCIAL EXCLUSIVO</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-white tracking-tight leading-tight">
                Pronto para Elevar Seu Nível de <span className="text-brand-signal">Treino e Performance?</span>
              </h2>

              <p className="text-base sm:text-lg font-sans text-slate-300 max-w-2xl font-normal leading-relaxed">
                Agende sua Avaliação Biomecânica Inicial no CT E Perform em Campinas e conheça a nossa estrutura presencial.
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-mono text-slate-400 pt-2">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-signal" />
                  Jardim Campos Elíseos • Campinas
                </span>
                <span aria-hidden="true">•</span>
                <span>Aceitamos Wellhub Gold</span>
                <span aria-hidden="true">•</span>
                <span>Atendimento sob agendamento</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center gap-4">
              <a
                href={CLIENT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-signal hover:bg-emerald-400 text-brand-ink font-mono font-bold text-sm uppercase tracking-wider shadow-flat transition-all focus:outline-none focus:ring-2 focus:ring-brand-signal min-h-[48px] border-b-2 border-slate-900 group"
              >
                <MessageSquare className="w-5 h-5 fill-brand-ink/20" />
                <span>Falar no WhatsApp Agora</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <p className="text-xs text-slate-400 font-mono">
                Telefone: {CLIENT_INFO.phone}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
