import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowRight, ShieldCheck, Sparkles, Droplet, Star } from 'lucide-react';

export const Hero: React.FC = () => {
  const waPickLink = "https://wa.me/77479668161?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%AF%20%D1%81%D0%BE%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0.%20%D0%9F%D0%BE%D0%BC%D0%BE%D0%B6%D0%B8%D1%82%D0%B5%20%D0%BF%D0%BE%D0%B4%D0%BE%D0%B1%D1%80%D0%B0%D1%82%D1%8C%20%D0%BE%D0%BF%D1%82%D0%B8%D0%BC%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BF%D1%80%D0%B5%D0%BF%D0%B0%D1%80%D0%B0%D1%82%20%D0%B4%D0%BB%D1%8F%20%D1%81%D0%BD%D0%B8%D0%B6%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B2%D0%B5%D1%81%D0%B0%20%D0%B8%20%D0%B7%D0%B4%D0%BE%D1%80%D0%BE%D0%B2%D1%8C%D1%8F.";

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-slate-50">
      
      {/* Decorative Blur Background Blobs */}
      <div className="absolute top-20 left-1/2 -translate-x-[60%] w-[320px] h-[320px] md:w-[600px] md:h-[600px] rounded-full bg-gradient-to-tr from-blue-300 via-cyan-200 to-indigo-100 opacity-40 blur-3xl pointer-events-none floating-blob" />
      <div className="absolute top-40 right-10 w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-tr from-cyan-200 to-emerald-100 opacity-20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 flex flex-col focus-within:outline-none">
            
            {/* Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-blue/8 border border-brand-blue/15 text-brand-blue font-semibold text-xs tracking-wide uppercase w-fit mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-neon" />
              <span>Сертифицированная Биофармацевтика в Казахстане</span>
            </motion.div>

            {/* Main Title Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1] mb-6"
            >
              Инновационные препараты <br className="hidden sm:inline" />
              для вашего <span className="bg-gradient-to-r from-brand-blue to-brand-neon bg-clip-text text-transparent">здоровья и стройности</span>
            </motion.h1>

            {/* Sub-headline description */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-8"
            >
              Оригинальные медицинские препараты и биоферменты (Mounjaro, Semaric, NAD+) для бережного и эффективного снижения веса, восстановления когнитивного баланса и биохакинга. Мы гарантируем фармацевтическую чистоту пептидов &gt;99% и бережную холодную доставку.
            </motion.p>

            {/* Bullet Quality USP Triggers */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10"
            >
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-brand-blue shrink-0 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Гарантия лаборатории</h4>
                  <p className="text-xs text-slate-500">Оригинальные партии, проверенные чистотные паспорта GMP.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-brand-blue shrink-0 mt-0.5">
                  <Droplet className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Холодовая доставка 2-8°C</h4>
                  <p className="text-xs text-slate-500">Доставляем в сертифицированных авиа-термобоксах по Казахстану.</p>
                </div>
              </div>
            </motion.div>

            {/* Highly converting Primary/Secondary CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
            >
              <a
                id="hero_primary_wa"
                href={waPickLink}
                target="_blank"
                rel="noreferrer referrer"
                className="relative inline-flex items-center justify-center gap-3.5 px-8 py-4 bg-green-500 hover:bg-green-600 shadow-xl shadow-green-500/25 text-white font-bold text-base sm:text-lg rounded-2xl transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer neon-glow-pulse select-none text-center"
              >
                <Phone className="w-5 h-5 fill-white" />
                <span>Подобрать препарат в WhatsApp</span>
              </a>

              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-slate-100/90 text-slate-800 hover:text-brand-blue border border-slate-200 shadow-sm font-semibold transition-all hover:scale-[1.02] cursor-pointer text-center"
              >
                <span>Смотреть каталог</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Hero Right Floating Graphic Mockups Column */}
          <div className="lg:col-span-5 h-full flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-gradient-to-br from-brand-deep to-brand-navy border border-slate-800 p-8 flex flex-col justify-between shadow-2xl overflow-hidden"
            >
              
              {/* Internal card glass glow decoration */}
              <div className="absolute top-0 right-0 w-[240px] h-[240px] rounded-full bg-brand-blue opacity-20 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-[240px] h-[240px] rounded-full bg-brand-neon opacity-10 blur-3xl pointer-events-none animate-pulse" />

              {/* Card Header visual with medical logo */}
              <div className="flex items-center justify-between relative z-10 border-b border-slate-800/60 pb-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-blue/20 flex items-center justify-center border border-brand-blue/30">
                    <Droplet className="w-4 h-4 text-brand-neon animate-bounce" />
                  </div>
                  <span className="font-mono text-xs font-bold tracking-widest text-slate-300">
                    BIOLINE SYSTEM
                  </span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-brand-neon stroke-brand-neon" />
                  ))}
                </div>
              </div>

              {/* Central Premium Interactive Vial Display */}
              <div className="relative py-8 flex flex-col items-center justify-center relative z-10 flex-grow">
                {/* Modern clean CSS molecule/peptide container representation */}
                <div className="relative flex items-center justify-center w-28 h-28 rounded-full bg-slate-900 border border-brand-neon/40 shadow-[0_0_24px_rgba(6,182,212,0.15)] mb-4">
                  <span className="font-mono text-sm tracking-widest text-white font-bold animate-pulse text-center leading-tight">
                    PEPTIDE<br />
                    <span className="text-brand-neon text-xs font-light">CORE</span>
                  </span>
                  
                  {/* Satellites or atomic visual rings */}
                  <div className="absolute inset-0 border-2 border-dashed border-brand-blue/30 rounded-full animate-[spin_10s_linear_infinite]" />
                  <div className="absolute -top-1 left-2 w-2.5 h-2.5 rounded-full bg-brand-neon shadow-[0_0_8px_#06b6d4]" />
                  <div className="absolute -bottom-1 right-2 w-2.5 h-2.5 rounded-full bg-brand-blue shadow-[0_0_8px_#2563eb]" />
                </div>
                
                {/* Badge text */}
                <span className="px-3 py-1 rounded-lg bg-brand-neon/10 border border-brand-neon/20 text-brand-neon font-mono text-[10px] tracking-widest uppercase font-bold -mt-2">
                  Purity &gt;99.2% certified
                </span>
              </div>

              {/* Bottom Card dynamic features indicators */}
              <div className="relative z-10 flex flex-col gap-3 pt-5 border-t border-slate-800/60 font-mono">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Препарат месяца:</span>
                  <span className="text-white font-bold text-right">Mounjaro (Тирзепатид)</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Доставка в Казахстан:</span>
                  <span className="text-green-400 font-bold text-right flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                    2 - 48 часов
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
