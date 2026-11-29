import React from 'react';
import { CLIENT_INFO } from '../data/mockData';
import { MapPin, Phone, Clock, ExternalLink, ShieldCheck } from 'lucide-react';

export const SocialProofLocation: React.FC = () => {
  return (
    <section id="contato" className="redesign-section bg-brand-paper">
      <div className="redesign-container space-y-8">
        
        {/* Wellhub Gold Banner */}
        <div className="p-7 sm:p-10 lg:p-12 rounded-2xl bg-brand-ink text-white border border-brand-border-dark redesign-wave relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-elevated">
          <div className="space-y-3 text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-signal/50 text-brand-signal text-sm font-medium">
              <ShieldCheck className="w-4 h-4 text-brand-signal" />
              <span>PARCERIA WELLHUB</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-display font-extrabold italic text-white tracking-tight">
              Treine com seu <span className="text-brand-signal">Wellhub (Gympass)</span>
            </h3>
            <p className="text-base text-slate-200 font-sans leading-relaxed">
              O CT aceita o plano <strong>Gold</strong>. Consulte sua elegibilidade no aplicativo e combine seu horário pelo WhatsApp.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 shrink-0">
            <img
              src="/images/wellhub-gold-badge.svg"
              alt="Selo Wellhub Gold Partner"
              width="240"
              height="60"
              className="h-14 w-auto"
            />
            <a
              href={CLIENT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-visible:outline-brand-signal redesign-button"
            >
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>

        {/* Location & Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
          
          {/* Contact Details Technical Sheet */}
          <div className="lg:col-span-5 p-6 sm:p-8 redesign-card space-y-8 flex flex-col justify-between shadow-subtle">
            <div className="space-y-6">
              <div>
                <span className="text-sm text-emerald-800 font-semibold tracking-wide">
                  Encontre o CT
                </span>
                <h3 className="text-2xl font-display font-bold text-brand-ink mt-1">
                  Endereço e horários
                </h3>
              </div>

              <div className="space-y-5 text-base text-slate-700">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-lime-50 text-brand-forest flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-ink text-sm">Endereço</p>
                    <p className="font-sans text-slate-800">{CLIENT_INFO.address}</p>
                    <p className="font-sans text-slate-800">{CLIENT_INFO.neighborhood} — Campinas/SP</p>
                    <p className="text-xs text-slate-500">CEP: {CLIENT_INFO.zip}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-lime-50 text-brand-forest flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-ink text-sm">Atendimento</p>
                    <p className="font-sans text-slate-800">Seg a Sex: <span className="font-mono text-emerald-800 font-bold">{CLIENT_INFO.schedule.weekdaysMorning}</span> • <span className="font-mono text-emerald-800 font-bold">{CLIENT_INFO.schedule.weekdaysAfternoon}</span></p>
                    <p className="text-xs text-slate-500 font-sans">{CLIENT_INFO.schedule.weekend}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-lime-50 text-brand-forest flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-ink text-sm">WhatsApp</p>
                    <p className="text-emerald-800 font-bold">{CLIENT_INFO.phone}</p>
                    <p className="text-xs text-slate-500 font-sans">Instagram: {CLIENT_INFO.instagram}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a
                href={CLIENT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg bg-brand-ink hover:bg-brand-forest text-white font-semibold text-sm min-h-[48px] transition-colors"
              >
                <span>Falar no WhatsApp com o CT</span>
                <ExternalLink className="w-4 h-4 text-brand-signal" />
              </a>
            </div>
          </div>

          {/* Interactive Map Container */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border-4 border-white bg-slate-100 min-h-[360px] relative shadow-subtle">
            <iframe
              title="Mapa de Localização CT E Perform Campinas"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(CLIENT_INFO.fullAddress)}&output=embed&hl=pt-BR`}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
};
