import React, { useEffect, useState } from 'react';
import { CLIENT_INFO } from '../data/mockData';
import { MessageSquare } from 'lucide-react';

export const QuickWhatsAppFloat: React.FC = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('main > section');
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={`${visible ? 'fixed' : 'hidden'} bottom-5 right-5 z-40 sm:hidden`}>
      <a
        href={CLIENT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-3 bg-brand-signal text-brand-ink font-mono font-bold text-xs uppercase tracking-wider shadow-elevated active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-brand-signal min-h-[44px] border-b-2 border-slate-900"
        aria-label="Agendar avaliação via WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-brand-ink/20" />
        <span>Agendar Avaliação</span>
      </a>
    </div>
  );
};
