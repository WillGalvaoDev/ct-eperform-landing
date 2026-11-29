import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { CLIENT_INFO } from '../data/mockData';

export const Hero: React.FC = () => {
  const poster = '/images/content/hero-poster.webp';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try { await video.play(); } catch { setPaused(true); }
    } else video.pause();
  };

  return (
    <section className="relative min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-between bg-brand-ink text-white overflow-hidden select-none">
      
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        width="1600"
        height="900"
        className="absolute inset-0 w-full h-full object-cover object-[60%_center] md:object-center pointer-events-none"
      />
      {!reducedMotion && <video
        ref={videoRef}
        src="/video/hero.mp4"
        poster={poster}
        autoPlay muted loop playsInline preload="metadata"
        aria-hidden="true"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="absolute inset-0 w-full h-full object-cover object-[60%_center] md:object-center pointer-events-none grayscale-[0.15] contrast-[1.05]"
      />}

      {/* Layer 2: Scrim Gradient Overlay */}
      <div className="absolute inset-0 hero-scrim pointer-events-none z-10" />

      {/* Layer 3: Main Content Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-16 w-full min-h-[100svh] flex-1 flex flex-col justify-end">
        <div className="max-w-full space-y-4">
          
          {/* Monumental Headline */}
          <h1 className="text-[clamp(2.4rem,8.5vw,8rem)] font-display uppercase font-extrabold text-white leading-[0.86] tracking-[-0.025em]">
            <span className="block">A CIÊNCIA</span>
            <span className="block">DO <span className="text-brand-signal">MOVIMENTO</span></span>
          </h1>

          {/* Support Line */}
          <p className="max-w-[38ch] font-mono text-[clamp(0.75rem,1.1vw,0.9375rem)] uppercase tracking-[0.22em] text-slate-300 font-bold">
            FORÇA, CONDICIONAMENTO E PREPARAÇÃO ESPORTIVA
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

      {!reducedMotion && <button
        type="button"
        onClick={() => void togglePlayback()}
        aria-label={paused ? 'Reproduzir vídeo' : 'Pausar vídeo'}
        className="absolute z-30 right-4 top-28 flex items-center justify-center w-11 h-11 text-white hover:text-brand-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-signal"
      >
        {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
      </button>}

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
