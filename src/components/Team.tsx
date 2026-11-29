import React from 'react';
import { TEAM, CLIENT_INFO } from '../data/mockData';
import { ArrowRight, MessageSquare, ShieldCheck } from 'lucide-react';

export const Team: React.FC = () => {
  const leader = TEAM[0];

  return (
    <section id="equipe" className="redesign-section">
      <div className="redesign-container">
        <div className="grid overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 to-brand-ink text-white shadow-elevated md:grid-cols-[4fr_5fr] md:items-stretch">
          <figure className="relative min-h-72 overflow-hidden bg-brand-signal pb-1 md:min-h-0 md:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]">
            <div className="absolute inset-x-0 bottom-1 top-0 md:[clip-path:polygon(0_0,99%_0,81%_100%,0_100%)]">
              <img
                src={leader.image}
                srcSet={`${leader.image.replace('1280', '640')} 640w, ${leader.image} 1280w`}
                sizes="(min-width: 768px) 45vw, 100vw"
                alt="Pessoa junto a equipamento de treino"
                loading="lazy"
                width={800}
                height={1000}
                className="h-full w-full object-cover object-top"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-ink/65 via-transparent to-transparent" />
            </div>
            <figcaption className="absolute bottom-4 left-4 rounded-lg bg-brand-ink px-3 py-1.5 text-xs text-white md:bottom-5 md:left-5">
              Imagem ilustrativa
            </figcaption>
          </figure>

          <div className="space-y-5 p-6 sm:p-8 md:py-10 md:pl-0 md:pr-7 lg:py-12 lg:pr-10">
            <p className="redesign-kicker text-brand-signal">Equipe</p>
            <h2 className="redesign-heading text-white">
              Quem conduz <span className="block text-brand-signal">seu treinamento</span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-emerald-50">
              {leader.bio}
            </p>

            <div className="space-y-3">
              <h3 className="redesign-kicker text-brand-signal">
                Áreas de atuação
              </h3>
              <ul className="flex flex-wrap gap-2">
                {leader.specialties.map((spec) => (
                  <li key={spec} className="redesign-pill gap-1.5 border-white/40 bg-white/5 text-white">
                    <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-signal" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={CLIENT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="redesign-button px-4 py-2.5 focus-visible:outline-white"
            >
              <MessageSquare aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span>Conversar com a Equipe no WhatsApp</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
