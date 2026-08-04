import React from 'react';
import { MapPin, Wifi, ShowerHead as Shower, Lock } from 'lucide-react';

export const FacilityGallery: React.FC = () => {
  const galleryItems = [
    {
      title: "Pista Sintética (Turf Track)",
      category: "ÁREA FUNCIONAL INDOOR",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1000&auto=format&fit=crop",
      description: "Pista sintética especial para tiros curtos, aceleração, trenó de carga (sled) e futebol funcional."
    },
    {
      title: "Área de Peso Livre & Racks",
      category: "STRENGTH ZONE",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
      description: "Racks profissionais, barras olímpicas, anilhas emborrachadas e halteres de alta precisão."
    },
    {
      title: "Espaço de Recovery & Prevenção",
      category: "RECUPERAÇÃO MUSCULAR",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop",
      description: "Área voltada para soltura miofascial, mobilidade pós-treino e recuperação muscular."
    }
  ];

  const amenities = [
    { icon: Shower, name: "Vestiários com Chuveiro Quente" },
    { icon: Lock, name: "Armários Individuais Seguros" },
    { icon: Wifi, name: "Wi-Fi de Alta Velocidade" },
    { icon: MapPin, name: "Estacionamento Fácil na Região" },
  ];

  return (
    <section id="estrutura" className="py-24 lg:py-32 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Technical Section Header */}
        <div className="max-w-3xl space-y-2 mb-16">
          <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold block">
            06 / INFRAESTRUTURA FÍSICA E COMODIDADES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase font-bold text-slate-900 tracking-tight">
            Espaço Projetado para o <span className="text-emerald-700">Seu Desempenho</span>
          </h2>
          <p className="text-base sm:text-lg font-sans text-slate-600 leading-relaxed">
            Localizado no Jardim Campos Elíseos em Campinas, nosso espaço une infraestrutura de alta performance com a conveniência que você precisa.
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
