import React, { useState, useEffect } from 'react';
import { SERVICES, CLIENT_INFO } from '../data/mockData';
import { ServiceItem } from '../types';
import { CheckCircle2, ArrowRight, X, MessageSquare } from 'lucide-react';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedService(null);
      }
    };
    if (selectedService) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedService]);

  return (
    <section id="servicos" className="py-24 lg:py-32 bg-brand-paper relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-2 mb-16">
          <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
            05 / PROGRAMAS E MODALIDADES DE TREINO
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight">
            Programas Específicos para a <span className="text-emerald-700">Sua Necessidade</span>
          </h2>
          <p className="text-base sm:text-lg font-sans text-slate-600 leading-relaxed">
            Conheça as modalidades oferecidas no CT E Perform em Campinas. Cada programa possui rotina própria e supervisão presencial contínua.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-slate-200 overflow-hidden flex flex-col justify-between shadow-subtle hover:border-emerald-600 transition-all duration-300 group"
            >
              {/* Card Thumbnail with Technical Tag */}
              <div className="relative h-60 overflow-hidden bg-slate-900">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  width="800"
                  height="500"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 grayscale-[15%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-transparent to-transparent"></div>
                
                {/* Technical Tag Label */}
                {service.badge && (
                  <div className="absolute top-4 left-4 px-2.5 py-1 bg-brand-ink border border-slate-700 text-brand-signal text-[11px] font-mono font-bold uppercase tracking-wider">
                    {service.badge}
                  </div>
                )}
                
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                    {service.category}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-display uppercase font-bold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm font-sans text-slate-600 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Key Benefits Preview */}
                <div className="space-y-2 pt-3 border-t border-slate-100 font-sans">
                  {service.benefits.slice(0, 2).map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span className="line-clamp-1">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-4 flex items-center justify-between gap-3 border-t border-slate-100 font-mono">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-bold text-slate-900 hover:text-emerald-800 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600 py-2 min-h-[44px] flex items-center"
                  >
                    VER DETALHES
                  </button>

                  <a
                    href={CLIENT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-brand-ink text-brand-signal hover:bg-slate-900 font-bold text-xs uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600 min-h-[44px]"
                  >
                    <span>AGENDAR</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal for Service Details */}
      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setSelectedService(null);
          }}
          tabIndex={-1}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-service-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white border border-slate-300 space-y-6 p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-elevated"
          >
            
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2.5 bg-slate-100 text-slate-700 hover:text-slate-950 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Fechar Modal"
              autoFocus
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 pr-10">
              <span className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-widest block">
                {selectedService.category}
              </span>
              <h3 id="modal-service-title" className="text-2xl sm:text-3xl font-display uppercase font-bold text-slate-900">
                {selectedService.title}
              </h3>
            </div>

            <p className="text-sm sm:text-base font-sans text-slate-700 leading-relaxed">
              {selectedService.fullDescription}
            </p>

            <div className="space-y-2 p-4 bg-slate-50 border border-slate-200 font-mono">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                PÚBLICO RECOMENDADO:
              </h4>
              <p className="text-xs font-sans text-slate-700 font-medium">
                {selectedService.targetAudience}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                PRINCIPAIS BENEFÍCIOS:
              </h4>
              <div className="space-y-2 font-sans">
                {selectedService.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
              <button
                onClick={() => setSelectedService(null)}
                className="w-full sm:w-auto px-5 py-3 bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold uppercase tracking-wider hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 min-h-[44px]"
              >
                FECHAR
              </button>

              <a
                href={CLIENT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-ink text-brand-signal hover:bg-slate-900 text-xs font-bold uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-emerald-600 min-h-[44px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>AGENDAR NO WHATSAPP</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
