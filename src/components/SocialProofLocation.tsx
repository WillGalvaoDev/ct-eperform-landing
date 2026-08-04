import React from 'react';
import { TESTIMONIALS, CLIENT_INFO } from '../data/mockData';
import { Star, MapPin, Phone, Clock, ExternalLink, ShieldCheck } from 'lucide-react';

export const SocialProofLocation: React.FC = () => {
  return (
    <section id="contato" className="py-24 lg:py-32 bg-brand-paper relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Wellhub Gold Banner */}
        <div className="p-8 sm:p-10 bg-brand-ink text-white border border-brand-border-dark relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-elevated">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-700 text-amber-400 font-mono text-xs font-bold uppercase">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>PARCERIA OFICIAL WELLHUB</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase tracking-tight">
              Treine Conosco Utilizando Seu <span className="text-amber-400">Wellhub (Gympass)</span>
            </h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              Aceitamos o plano <strong>Gold Partner</strong>. Faça o check-in na plataforma e agende seu horário presencial de treino individualizado pelo WhatsApp.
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
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-colors min-h-[44px] flex items-center justify-center border-b-2 border-amber-700"
            >
              Agendar Check-in no WhatsApp
            </a>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
              EVIDÊNCIA & PROVA SOCIAL
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold uppercase text-slate-900 tracking-tight">
              O Que Dizem Nossos <span className="text-emerald-700">Alunos & Atletas</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testi) => (
              <div
                key={testi.id}
                className="p-8 bg-white border border-slate-200 space-y-4 flex flex-col justify-between shadow-subtle hover:border-emerald-600 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(testi.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      5.0 / 5.0
                    </span>
                  </div>

                  <span className="inline-block px-2.5 py-1 bg-slate-100 text-emerald-800 text-xs font-mono font-bold border border-slate-200">
                    {testi.highlight}
                  </span>

                  <p className="text-sm text-slate-700 italic leading-relaxed">
                    "{testi.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 font-mono">
                  <p className="text-sm font-bold text-slate-900">{testi.author}</p>
                  <p className="text-xs text-slate-500">{testi.role} • {testi.modality}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location & Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
          
          {/* Contact Details Technical Sheet */}
          <div className="lg:col-span-5 p-8 bg-white border border-slate-200 space-y-8 flex flex-col justify-between shadow-subtle">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono text-emerald-800 font-bold uppercase tracking-widest">
                  FICHA DE LOCALIZAÇÃO
                </span>
                <h3 className="text-2xl font-display font-bold uppercase text-slate-900 mt-1">
                  Venha Conhecer o CT E Perform
                </h3>
              </div>

              <div className="space-y-5 text-sm text-slate-700 font-mono">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-brand-ink text-brand-signal flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 uppercase text-xs">Endereço:</p>
                    <p className="font-sans text-slate-800">{CLIENT_INFO.address}</p>
                    <p className="font-sans text-slate-800">{CLIENT_INFO.neighborhood} — Campinas/SP</p>
                    <p className="text-xs text-slate-500">CEP: {CLIENT_INFO.zip}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-brand-ink text-brand-signal flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 uppercase text-xs">Horário de Funcionamento:</p>
                    <p className="font-sans text-slate-800">Seg a Sex: <span className="font-mono text-emerald-800 font-bold">{CLIENT_INFO.schedule.weekdaysMorning}</span> • <span className="font-mono text-emerald-800 font-bold">{CLIENT_INFO.schedule.weekdaysAfternoon}</span></p>
                    <p className="text-xs text-slate-500 font-sans">{CLIENT_INFO.schedule.weekend}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-brand-ink text-brand-signal flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 uppercase text-xs">Atendimento Direct:</p>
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
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-ink hover:bg-slate-900 text-white font-mono font-bold text-xs uppercase tracking-wider min-h-[44px] transition-all border-b-2 border-brand-signal"
              >
                <span>Falar no WhatsApp com o CT</span>
                <ExternalLink className="w-4 h-4 text-brand-signal" />
              </a>
            </div>
          </div>

          {/* Interactive Map Container */}
          <div className="lg:col-span-7 crosshair-corner border border-slate-200 bg-slate-100 min-h-[360px] relative shadow-subtle">
            <iframe
              title="Mapa de Localização CT E Perform Campinas"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.8872088523315!2d-47.094589!3d-22.917539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c8c88e5d0e7a2b%3A0x6b87640a34b9cf80!2sRua%20Ernesto%20Alves%20Filho%2C%2065%20-%20Jardim%20Novo%20Campos%20El%C3%ADseos%2C%20Campinas%20-%20SP%2C%2013060-057!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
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
