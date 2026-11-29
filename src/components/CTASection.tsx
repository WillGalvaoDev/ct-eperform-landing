import { CLIENT_INFO } from '../data/mockData';
import { MessageSquare, ShieldCheck, MapPin, CalendarDays, Phone } from 'lucide-react';

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-brand-ink py-20 text-white lg:py-28" aria-labelledby="booking-title">
      <img src="/images/redesign/cta-gym.webp" alt="" width="1600" height="960" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/30 to-brand-ink/20" />
      <div aria-hidden="true" className="absolute -right-24 bottom-0 h-3/4 w-1/3 -skew-x-[28deg] rounded-tl-[100px] border-l border-brand-signal/70 bg-brand-forest/60" />
      <div className="redesign-container relative grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <span className="redesign-pill border-brand-signal/60 text-brand-signal"><CalendarDays className="h-4 w-4" />Primeiro atendimento</span>
          <h2 id="booking-title" className="font-display text-4xl font-extrabold italic leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Agende sua<br /><span className="text-brand-signal">avaliação inicial</span></h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">Converse com nossa equipe, informe seu objetivo e consulte os horários disponíveis para conhecer o CT.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm text-slate-200">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-brand-signal" />Jardim Campos Elíseos • Campinas</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-signal" />Plano Wellhub Gold</span>
            <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-signal" />Atendimento sob agendamento</span>
          </div>
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-center">
          <a href={CLIENT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="focus-visible:outline-brand-signal redesign-button px-7 py-4 text-base"><MessageSquare className="h-5 w-5" />Falar pelo WhatsApp</a>
          <p className="flex items-center gap-2 text-sm text-slate-200"><Phone className="h-4 w-4 text-brand-signal" />{CLIENT_INFO.phone}</p>
        </div>
      </div>
    </section>
  );
}
