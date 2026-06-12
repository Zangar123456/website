import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Shield, Activity, Phone } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const waLink = "https://wa.me/77479668161?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BF%D0%BE%D0%BB%D1%83%D1%87%D0%B8%D1%82%D1%8C%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E%20%D0%BF%D0%BE%20%D0%BF%D1%80%D0%B5%D0%BF%D0%B0%D1%80%D0%B0%D1%82%D0%B0%D0%BC.";

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-panel shadow-sm py-4 bg-white/90 backdrop-blur-md' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with modern scientific typography styling */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-brand-neon text-white shadow-md shadow-brand-blue/20">
              <Activity className="w-5 h-5 animate-pulse" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-blue to-brand-neon opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur-sm" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-brand-blue transition-colors">
                BIO<span className="text-brand-blue font-light">LINE</span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 font-bold -mt-1">
                Peptides & Biohacking
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#catalog" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">
              Каталог
            </a>
            <a href="#advantages" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">
              Преимущества
            </a>
            <a href="#quiz" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">
              Подбор препарата
            </a>
            <a href="#faq" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">
              F.A.Q
            </a>
            <a href="#reviews" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">
              Отзывы
            </a>
          </nav>

          {/* WhatsApp CTA Action buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-[10px] font-mono font-bold text-green-500 uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                Специалист онлайн
              </span>
              <a href="tel:87479668161" className="text-xs font-mono text-slate-600 hover:text-brand-blue font-semibold">
                8 (747) 966-81-61
              </a>
            </div>
            
            <a
              id="header_cta_wa"
              href={waLink}
              target="_blank"
              rel="noreferrer referrer"
              className="relative inline-flex items-center justify-center gap-2 px-5 nav-whatsapp shadow-lg shadow-green-500/20 py-2.5 rounded-xl bg-green-500 text-white font-semibold text-sm hover:bg-green-600 transition-all hover:scale-[1.03] active:scale-[0.98] outline-none"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Консультация</span>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 border-2 border-white animate-bounce" />
            </a>
          </div>

          {/* Mobile Menu button toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu container overlay */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200/80 shadow-xl px-4 py-6 flex flex-col gap-4"
        >
          <a
            href="#catalog"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-800 hover:text-brand-blue py-2 border-b border-slate-50 transition-colors"
          >
            Каталог препаратов
          </a>
          <a
            href="#advantages"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-800 hover:text-brand-blue py-2 border-b border-slate-50 transition-colors"
          >
            Преимущества качества
          </a>
          <a
            href="#quiz"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-800 hover:text-brand-blue py-2 border-b border-slate-50 transition-colors"
          >
            Пройти тест на подбор
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-800 hover:text-brand-blue py-2 border-b border-slate-50 transition-colors"
          >
            Часто задаваемые вопросы
          </a>
          <a
            href="#reviews"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-800 hover:text-brand-blue py-2 border-b border-slate-50 transition-colors"
          >
            Отзывы клиентов
          </a>
          
          <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
              <span className="text-xs font-mono font-bold text-slate-500">
                Консультанты на связи по Казахстану
              </span>
            </div>
            
            <a
              id="header_cta_wa_mobile"
              href={waLink}
              target="_blank"
              rel="noreferrer referrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold text-base shadow-lg shadow-green-500/20 text-center cursor-pointer transition-transform active:scale-95"
            >
              <Phone className="w-5 h-5 fill-white" />
              <span>Написать в WhatsApp</span>
            </a>
            
            <a href="tel:87479668161" className="text-center text-sm font-mono text-slate-500 hover:text-brand-blue font-semibold py-1">
              8 (747) 966-81-61
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
};
