import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 4 seconds to catch user's attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const widgetLink = "https://wa.me/77479668161?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BF%D0%BE%D0%BB%D1%83%D1%87%D0%B8%D1%82%D1%8C%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E%20%D0%BF%D0%BE%20%D0%BF%D0%BE%D0%B4%D0%B1%D0%BE%D1%80%D1%83%20%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%BE%D0%B2.";

  return (
    <div className="fixed bottom-6 right-6 z-55 flex flex-col items-end gap-2.5 pointer-events-none">
      
      {/* Tooltip speech bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="pointer-events-auto relative bg-slate-900 text-white p-3.5 rounded-2xl shadow-xl border border-slate-800 text-xs font-semibold max-w-[220px] select-none mr-1 flex items-start gap-2"
          >
            <div className="flex-grow">
              <span className="text-green-400 font-mono font-bold text-[9px] uppercase block tracking-wider mb-0.5">
                Консультант онлайн
              </span>
              <span>Поможем подобрать дозировку и составить курс лечения в WhatsApp!</span>
            </div>
            <button 
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-white cursor-pointer mt-0.5 shrink-0"
              aria-label="Close tooltip"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            
            {/* Triangular arrow anchor for tooltip bubble */}
            <div className="absolute right-6 -bottom-1.5 w-3.5 h-3.5 bg-slate-900 border-r border-b border-slate-800 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Pulsating Action Circle Badge */}
      <a
        id="floating_action_wa_widget"
        href={widgetLink}
        target="_blank"
        rel="noreferrer referrer"
        className="pointer-events-auto relative w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl flex items-center justify-center text-white cursor-pointer hover:scale-[1.08] active:scale-95 transition-transform duration-200 neon-glow-pulse select-none group"
        title="Написать в WhatsApp эксперту"
      >
        <MessageCircle className="w-7 h-7 fill-white stroke-none group-hover:scale-105 transition-transform" />
        
        {/* Dynamic ping alert badge */}
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-extrabold flex items-center justify-center border-2 border-white animate-bounce">
          1
        </span>
      </a>

    </div>
  );
};
