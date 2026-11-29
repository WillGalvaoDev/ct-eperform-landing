import React from 'react';
import { MapPin, Wifi, ShowerHead as Shower, Lock } from 'lucide-react';

export const FacilityGallery: React.FC = () => {
  const galleryItems = [
    {
      title: "Pista sintética",
      category: "ÁREA FUNCIONAL",
      image: "/images/content/facility-1-1280.webp",
      description: "Espaço para arrancadas, deslocamentos curtos, exercícios com bola e trenó de carga."
    },
    {
      title: "Pesos livres e racks",
      category: "ÁREA DE FORÇA",
      image: "/images/content/facility-2-1280.webp",
      description: "Racks, barras, anilhas e halteres para exercícios resistidos."
    },
    {
      title: "Mobilidade e recuperação",
      category: "ÁREA DE RECUPERAÇÃO",
      image: "/images/content/facility-3-1280.webp",
      description: "Espaço para exercícios de mobilidade e liberação miofascial."
    }
  ];

  const amenities = [
    { icon: Shower, name: "Vestiários com chuveiro quente" },
    { icon: Lock, name: "Armários individuais" },
    { icon: Wifi, name: "Wi-Fi" },
    { icon: MapPin, name: "Estacionamento na região" },
  ];

  return (
    <section id="estrutura" className="py-24 lg:py-32 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Technical Section Header */}
        <div className="max-w-3xl space-y-2 mb-16">
          <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
            AMBIENTES E EQUIPAMENTOS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight">
            Conheça nossa <span className="text-emerald-700">estrutura de treino</span>
          </h2>
          <p className="text-base sm:text-lg font-sans text-slate-600 leading-relaxed">
            Áreas destinadas ao trabalho de força, deslocamentos esportivos e mobilidade. Imagens ilustrativas.
          </p>
        </div>

        {/* Gallery Grid with Calibration Crosshairs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 overflow-hidden group hover:border-emerald-600 shadow-subtle transition-all duration-300"
            >
              <div className="relative crosshair-corner h-64 overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  srcSet={`${item.image.replace("1280", "640")} 640w, ${item.image} 1280w`}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  alt={item.title}
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 grayscale-[15%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 bg-brand-ink text-brand-signal text-[10px] font-mono font-bold uppercase tracking-wider border border-slate-700">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <h3 className="text-xl font-display uppercase font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm font-sans text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Amenities Bar (Régua de Especificações de Infraestrutura) */}
        <div className="mt-16 pt-8 border-t border-b border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs text-slate-800">
          {amenities.map((amenity, idx) => {
            const Icon = amenity.icon;
            return (
              <div key={idx} className="flex items-center gap-3 pt-4 sm:pt-0 first:pt-0 sm:first:pl-0 sm:pl-6">
                <div className="w-7 h-7 bg-brand-ink text-brand-signal flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold uppercase tracking-wide">
                  {amenity.name}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
