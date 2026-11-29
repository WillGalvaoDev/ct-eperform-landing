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
    <section id="servicos" className="redesign-section border-t border-brand-border">
      <div className="redesign-container">
        <div className="mb-8 grid gap-4 md:mb-12 md:grid-cols-2 md:items-center md:gap-12">
          <h2 className="redesign-heading text-slate-950">
            Programas de <span className="block text-emerald-800">preparação física</span>
          </h2>
          <p className="redesign-intro max-w-md md:border-l-2 md:border-lime-500 md:pl-6">
            Conheça as modalidades e as capacidades trabalhadas em cada programa.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((service) => (
            <article key={service.id} className="redesign-card group flex flex-col overflow-hidden bg-white">
              <div className="relative aspect-[16/9] overflow-hidden bg-brand-ink">
                <img
                  src={service.image}
                  srcSet={service.image ? `${service.image.replace('1280', '640')} 640w, ${service.image} 1280w` : undefined}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  alt={service.title}
                  loading="lazy"
                  width={800}
                  height={500}
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-lg bg-brand-ink px-3 py-1.5 font-mono text-xs font-bold uppercase text-brand-signal">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-4 pt-5 lg:px-6">
                <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-slate-950 lg:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  {service.shortDescription}
                </p>

                <ul className="mt-4 flex-1 space-y-2 text-sm font-medium text-slate-800">
                  {service.benefits.slice(0, 2).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <CheckCircle2 aria-hidden="true" className="mt-px h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <button
                    type="button"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelectedService(service);
                    }}
                    className="inline-flex min-h-11 items-center py-2 font-mono text-sm font-bold uppercase text-slate-950 underline decoration-slate-400 underline-offset-4 hover:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    Ver detalhes
                  </button>

                  <a
                    href={CLIENT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="redesign-button min-h-11 px-4 py-2 uppercase"
                  >
                    <span>Agendar</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>

            </article>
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
            className="redesign-card relative max-h-[90vh] w-full max-w-2xl space-y-6 overflow-y-auto p-6 shadow-elevated sm:p-8"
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

            <p className="text-base leading-relaxed text-slate-700">
              {selectedService.fullDescription}
            </p>

            <div className="space-y-2 p-4 bg-slate-50 border border-slate-200 font-mono">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                PÚBLICO RECOMENDADO:
              </h4>
              <p className="font-sans text-base font-medium text-slate-700">
                {selectedService.targetAudience}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                PRINCIPAIS BENEFÍCIOS:
              </h4>
              <div className="space-y-2 font-sans">
                {selectedService.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-base text-slate-700">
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
