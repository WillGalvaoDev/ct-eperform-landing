import React from 'react';
import { CLIENT_INFO } from '../data/mockData';
import { Instagram, Phone, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-ink text-white border-t border-brand-border-dark pt-16 pb-12 text-sm">
      <div className="redesign-container space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-brand-signal text-brand-ink font-mono font-extrabold text-base flex items-center justify-center border-b-2 border-emerald-900">
                E
              </div>
              <div>
                <span className="font-display italic uppercase font-extrabold text-2xl text-white tracking-tight">
                  CT E PERFORM
                </span>
                <p className="text-xs font-sans text-brand-signal uppercase tracking-widest">
                  Centro de Treinamento
                </p>
              </div>
            </div>

            <p className="text-sm font-sans text-slate-300 max-w-sm leading-relaxed">
              Centro de treinamento físico e preparação esportiva em Campinas, com atendimento mediante agendamento.
            </p>

            <div className="flex items-center gap-4 pt-2 font-mono">
              <a
                href={CLIENT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-transparent border border-slate-600 flex items-center justify-center text-slate-300 hover:text-brand-signal hover:border-brand-signal transition-colors focus:outline-none focus:ring-2 focus:ring-brand-signal"
                aria-label="Instagram CT E Perform"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href={CLIENT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-transparent border border-slate-600 text-brand-signal font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-signal min-h-[44px] flex items-center"
              >
                WhatsApp: {CLIENT_INFO.phone}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3 font-sans">
            <h3 className="text-base font-bold text-white">
              LINKS RÁPIDOS
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#posicionamento" className="inline-flex items-center min-h-[44px] text-slate-300 hover:text-brand-signal transition-colors focus:outline-none focus:underline">Posicionamento</a></li>
              <li><a href="#metodologia" className="inline-flex items-center min-h-[44px] text-slate-300 hover:text-brand-signal transition-colors focus:outline-none focus:underline">Metodologia</a></li>
              <li><a href="#servicos" className="inline-flex items-center min-h-[44px] text-slate-300 hover:text-brand-signal transition-colors focus:outline-none focus:underline">Modalidades de Treino</a></li>
              <li><a href="#estrutura" className="inline-flex items-center min-h-[44px] text-slate-300 hover:text-brand-signal transition-colors focus:outline-none focus:underline">Estrutura em Campinas</a></li>
              <li><a href="#equipe" className="inline-flex items-center min-h-[44px] text-slate-300 hover:text-brand-signal transition-colors focus:outline-none focus:underline">Corpo Técnico</a></li>
              <li><a href="#contato" className="inline-flex items-center min-h-[44px] text-slate-300 hover:text-brand-signal transition-colors focus:outline-none focus:underline">Localização & Wellhub</a></li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-4 space-y-3 font-sans">
            <h3 className="text-base font-bold text-white">
              LOCALIZAÇÃO & HORÁRIOS
            </h3>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-signal shrink-0 mt-0.5" />
                <span className="font-sans text-slate-300">{CLIENT_INFO.fullAddress}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-brand-signal shrink-0 mt-0.5" />
                <span>Seg a Sex: 06:00–12:00 | 17:00–20:00 (Por agendamento)</span>
              </p>
              <p className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-brand-signal shrink-0 mt-0.5" />
                <span>Atendimento: {CLIENT_INFO.phone}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-300">
          <p>© {currentYear} CT E Perform. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Ciência do Movimento & Alta Performance em Campinas - SP
          </p>
        </div>

      </div>
    </footer>
  );
};
