import React, { useState } from 'react';
import { FAQS } from '../data/mockData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 lg:py-32 bg-white relative border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Technical Section Header */}
        <div className="max-w-2xl space-y-2 mb-16">
          <span className="text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold inline-flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-emerald-700" />
            <span>08 / ESPECIFICAÇÕES E DÚVIDAS FREQUENTES</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-display uppercase font-bold text-slate-900">
            Perguntas <span className="text-emerald-700">Frequentes</span>
          </h2>
          <p className="text-slate-600 text-base font-sans leading-relaxed">
            Tire suas dúvidas sobre o funcionamento do CT E Perform, agendamentos, Wellhub e treinos presenciais em Campinas.
          </p>
        </div>

        {/* Technical Specifications Accordion List (Linhas com Régua Fina) */}
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="transition-colors">
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full py-5 px-3 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-emerald-600 hover:bg-slate-50 transition-colors min-h-[48px]"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 bg-brand-ink text-brand-signal text-[10px] font-mono font-bold uppercase shrink-0">
                      {faq.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold font-display uppercase text-slate-900">
                      {faq.question}
                    </h3>
                  </div>
                  
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-700 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-label={faq.question}
                    className="px-3 pb-6 text-sm font-sans text-slate-700 leading-relaxed pt-2 animate-fadeIn"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
