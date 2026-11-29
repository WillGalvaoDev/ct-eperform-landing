import React from 'react';
import { Activity, CarFront, Dumbbell, Lock, PersonStanding, ShowerHead as Shower, Wifi } from 'lucide-react';

export const FacilityGallery: React.FC = () => {
  const galleryItems = [
    {
      title: "Pista sintética",
      icon: Activity,
      image: "/images/content/facility-1-1280.webp",
      description: "Espaço para arrancadas, deslocamentos curtos, exercícios com bola e trenó de carga."
    },
    {
      title: "Pesos livres e racks",
      icon: Dumbbell,
      image: "/images/content/facility-2-1280.webp",
      description: "Racks, barras, anilhas e halteres para exercícios resistidos."
    },
    {
      title: "Mobilidade e recuperação",
      icon: PersonStanding,
      image: "/images/content/facility-3-1280.webp",
      description: "Espaço para exercícios de mobilidade e liberação miofascial."
    }
  ];

  const amenities = [
    { icon: Shower, name: "Vestiários com chuveiro quente" },
    { icon: Lock, name: "Armários individuais" },
    { icon: Wifi, name: "Wi-Fi" },
    { icon: CarFront, name: "Estacionamento na região" },
  ];

  return (
    <section id="estrutura" className="redesign-section border-t border-brand-border">
      <div className="redesign-container">
        <div className="mb-6 grid items-center gap-6 md:mb-8 md:grid-cols-[4fr_5fr]">
          <div className="space-y-4">
            <p className="redesign-kicker">Ambientes e equipamentos</p>
            <h2 className="redesign-heading text-slate-950">
              Estrutura pensada para maximizar <span className="text-emerald-800">seu desempenho</span>
            </h2>
            <p className="redesign-intro max-w-md">
              Áreas destinadas ao trabalho de força, deslocamentos esportivos e mobilidade.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl bg-brand-signal pb-1 md:[clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]">
            <img
              src="/images/redesign/facility-overview.webp"
              alt="Foto ilustrativa de um ambiente de treino com equipamentos e pesos"
              loading="lazy"
              width={1000}
              height={667}
              className="aspect-[16/9] w-full object-cover md:[clip-path:polygon(15.75%_0,100%_0,100%_100%,0.75%_100%)]"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {galleryItems.map(({ title, icon: Icon, image, description }) => (
            <article key={title} className="group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl bg-emerald-950 text-white shadow-subtle">
              <img
                src={image}
                srcSet={`${image.replace('1280', '640')} 640w, ${image} 1280w`}
                sizes="(min-width: 768px) 33vw, 100vw"
                alt={title}
                loading="lazy"
                width={800}
                height={600}
                className="absolute inset-x-0 top-0 h-4/5 w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
              />
              <div className="relative mt-32 bg-gradient-to-b from-emerald-950/80 via-emerald-950 to-emerald-950 px-5 pb-5 pt-4 lg:px-6">
                <span className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-signal/50 bg-brand-ink text-brand-signal">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold leading-tight tracking-tight lg:text-2xl">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-emerald-50">{description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-600">Imagens ilustrativas.</p>

        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-brand-border pt-6 text-sm font-semibold text-emerald-950 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-brand-border">
          {amenities.map(({ icon: Icon, name }) => (
            <li key={name} className="flex items-center gap-3 md:justify-center md:px-3 lg:gap-4">
              <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-emerald-800 lg:h-7 lg:w-7" />
              <span className="max-w-36">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
