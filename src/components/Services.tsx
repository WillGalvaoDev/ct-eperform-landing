import React, { useState, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { SERVICES, CLIENT_INFO } from '../data/mockData';
import { ServiceItem } from '../types';
import { CheckCircle2, ArrowRight, X, MessageSquare } from 'lucide-react';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedService || !dialog) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.getPropertyValue('overflow');
    const previousOverflowPriority = document.body.style.getPropertyPriority('overflow');
    // The portal is a body sibling, so the entire page can be isolated without
    // making the dialog itself inert. Restore preexisting state on every close.
    const background = Array.from(document.body.children)
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== dialog)
      .map(element => ({ element, inert: element.getAttribute('inert') }));
    background.forEach(({ element }) => { element.inert = true; });
    document.body.style.setProperty('overflow', 'hidden');

    const controls = () => Array.from(dialog.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    )).filter(element => element.tabIndex >= 0 && element.getClientRects().length > 0
      && getComputedStyle(element).visibility !== 'hidden');
    const focusFirst = () => (controls()[0] ?? dialog).focus({ preventScroll: true });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedService(null);
      } else if (e.key === 'Tab') {
        const available = controls();
        const first = available[0];
        const last = available[available.length - 1];
        if (!first || !last) {
          e.preventDefault();
          dialog.focus();
        } else if (e.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const handleFocus = (event: FocusEvent) => {
      if (event.target instanceof Node && !dialog.contains(event.target)) focusFirst();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocus);
    focusFirst();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', handleFocus);
      background.forEach(({ element, inert }) => {
        if (inert === null) element.removeAttribute('inert');
        else element.setAttribute('inert', inert);
      });
      if (previousOverflow) document.body.style.setProperty('overflow', previousOverflow, previousOverflowPriority);
      else document.body.style.removeProperty('overflow');
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [selectedService]);

  return (
    <section id="servicos" className="py-24 lg:py-32 bg-brand-paper relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-2 mb-16">
          <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
            MODALIDADES DE TREINO
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight">
            Programas de <span className="text-emerald-700">preparação física</span>
          </h2>
          <p className="text-base sm:text-lg font-sans text-slate-600 leading-relaxed">
            Conheça as modalidades e as capacidades trabalhadas em cada programa.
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
                    srcSet={`${service.image?.replace("1280", "640")} 640w, ${service.image} 1280w`}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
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
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelectedService(service);
                    }}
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
      {selectedService && createPortal(
        <div
          ref={dialogRef}
          onClick={() => setSelectedService(null)}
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
        </div>,
        document.body,
      )}

    </section>
  );
};
