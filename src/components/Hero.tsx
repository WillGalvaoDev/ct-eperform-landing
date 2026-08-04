import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CLIENT_INFO } from '../data/mockData';

export const Hero: React.FC = () => {
  // Largest candidate. Also reused by the decorative trace layers below so they
  // resolve to the same cache entry the <img> already downloaded on desktop.
  // Query-parameter ORDER must match index.html's rel=preload imagesrcset exactly.
  // A different ordering is a different cache key and the browser downloads the
  // hero twice (measured: 2x 137 KB) while the preload goes unused.
  const heroSrc = (w: number) =>
    `https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=${w}&auto=format&fit=crop`;
  const imageUrl = heroSrc(1920);
  const imageSrcSet = [640, 828, 1280, 1920].map((w) => `${heroSrc(w)} ${w}w`).join(', ');

  return (
    <section className="relative min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-between bg-brand-ink text-white overflow-hidden select-none">
      
      {/* Layer 0: Base Full-Bleed Image */}
      <img
        src={imageUrl}
        srcSet={imageSrcSet}
        sizes="100vw"
        alt="Atleta em movimento e treinamento de alta performance no CT E Perform"
        fetchPriority="high"
        width="1920"
        height="1080"
        className="absolute inset-0 w-full h-full object-cover object-[65%_center] md:object-center grayscale-[0.35] contrast-[1.12] saturate-[0.9] animate-hero-zoom pointer-events-none"
      />

      {/* Layer 1: Stroboscopic Motion Trace Layers (Desktop ≥ md) */}
      <div aria-hidden="true" className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 -left-[5%] opacity-20 mix-blend-screen grayscale contrast-125 transform scale-105 pointer-events-none"
          style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div
          className="absolute inset-0 -left-[10%] opacity-[0.12] mix-blend-screen grayscale contrast-125 transform scale-105 pointer-events-none"
          style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div
          className="absolute inset-0 -left-[16%] opacity-[0.06] mix-blend-screen grayscale contrast-125 transform scale-105 pointer-events-none"
          style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
      </div>

      {/* Layer 2: Scrim Gradient Overlay */}
      <div className="absolute inset-0 hero-scrim pointer-events-none z-10" />

      {/* Layer 3: Main Content Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-16 w-full flex-1 flex flex-col justify-end">
        <div className="max-w-[16ch] lg:max-w-2xl space-y-4">
          
          {/* Monumental Headline */}
          <h1 className="text-[clamp(2.75rem,9.5vw,8.5rem)] font-display uppercase font-extrabold text-white leading-[0.86] tracking-[-0.025em]">
            <span className="block">A CIÊNCIA</span>
            <span className="block">DO <span className="text-brand-signal">MOVIMENTO</span></span>
          </h1>

          {/* Support Line */}
          <p className="font-mono text-[clamp(0.75rem,1.1vw,0.9375rem)] uppercase tracking-[0.22em] text-slate-300 font-bold">
            APLICADA À SUA MÁXIMA PERFORMANCE
          </p>

          {/* Single CTA Button */}
          <div className="pt-4">
            <a
              href={CLIENT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-9 py-4 bg-brand-signal hover:translate-y-[-2px] text-brand-ink font-mono font-bold text-xs uppercase tracking-[0.08em] shadow-flat transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink focus-visible:ring-brand-signal min-h-[52px] border-b-2 border-slate-900"
            >
              <span>AGENDAR AVALIAÇÃO</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>

      {/* Layer 4: Technical Base Ruler */}
      <div className="relative z-20 w-full ruler-hairline bg-brand-ink/90 backdrop-blur-sm border-t border-brand-signal/30 font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-slate-800">
            
            <div className="flex items-center gap-2 md:px-4 first:pl-0">
              <span className="w-2 h-2 rounded-full bg-brand-signal animate-signal-tick shrink-0"></span>
              <span className="font-bold text-slate-200">CAMPINAS · SP</span>
            </div>

            <div className="flex items-center md:px-4">
              <span>SEG–SEX</span>
            </div>

            <div className="flex items-center md:px-4">
              <span>06–12 · 17–20</span>
            </div>

            <div className="flex items-center md:px-4 last:pr-0">
              <span className="text-brand-signal font-bold">SOB AGENDAMENTO</span>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};
