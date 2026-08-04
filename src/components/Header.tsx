import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, MapPin } from 'lucide-react';
import { CLIENT_INFO } from '../data/mockData';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinks = [
    { name: 'POSICIONAMENTO', href: '#posicionamento' },
    { name: 'METODOLOGIA', href: '#metodologia' },
    { name: 'MODALIDADES', href: '#servicos' },
    { name: 'ESTRUTURA', href: '#estrutura' },
    { name: 'EQUIPE', href: '#equipe' },
    { name: 'CONTATO & FAQ', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-ink/95 border-b border-brand-border-dark py-3 shadow-elevated text-white'
          : 'bg-brand-ink/90 border-b border-brand-border-dark/60 py-4 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo - Scoreboard Tabular Mark */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-signal p-1"
          >
            <div aria-hidden="true" className="w-8 h-8 bg-brand-signal text-brand-ink font-mono font-extrabold text-base flex items-center justify-center border-b-2 border-emerald-900">
              E
            </div>
            <div className="flex flex-col">
              <span className="font-display uppercase font-bold text-sm tracking-wide text-white flex items-center gap-1.5">
                CT E PERFORM
                <span className="inline-block w-2 h-2 rounded-full bg-brand-signal animate-signal-tick"></span>
              </span>
              <span aria-hidden="true" className="text-[10px] tracking-widest uppercase font-mono text-slate-400 font-medium">
                Campinas • SP
              </span>
            </div>
          </a>

          {/* Desktop Technical Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 font-mono text-xs" aria-label="Navegação Principal">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-brand-signal transition-colors focus:outline-none focus:ring-2 focus:ring-brand-signal px-1 py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Header Action */}
          <div className="hidden md:flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-1.5 text-xs text-slate-400 font-mono">
              <MapPin className="w-3.5 h-3.5 text-brand-signal" />
              <span>Jd. Campos Elíseos</span>
            </div>

            <a
              href={CLIENT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-signal text-brand-ink font-mono font-bold text-xs uppercase tracking-wider hover:bg-emerald-400 transition-all focus:outline-none focus:ring-2 focus:ring-brand-signal min-h-[44px] border-b-2 border-emerald-900"
            >
              <MessageSquare className="w-4 h-4 fill-brand-ink/20" />
              <span>Agendar Avaliação</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 bg-slate-900 border border-slate-700 text-slate-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-signal min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label={mobileMenuOpen ? 'Fechar Menu' : 'Abrir Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-ink border-b border-brand-border-dark px-4 pt-4 pb-6 space-y-4 animate-fadeIn font-mono">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 text-sm font-bold text-slate-200 hover:bg-slate-900 hover:text-brand-signal transition-colors min-h-[44px] flex items-center border-b border-slate-800"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 px-3">
              <Phone className="w-3.5 h-3.5 text-brand-signal" />
              <span>{CLIENT_INFO.phone}</span>
            </div>
            
            <a
              href={CLIENT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-brand-signal text-brand-ink font-bold text-xs uppercase tracking-wider min-h-[44px] border-b-2 border-emerald-900"
            >
              <MessageSquare className="w-4 h-4" />
              <span>AGENDAR PELO WHATSAPP</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
