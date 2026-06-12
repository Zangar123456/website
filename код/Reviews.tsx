import React from 'react';
import { Star, MessageSquareQuote, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '../data';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 md:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 text-brand-neon font-mono text-xs font-bold tracking-wider uppercase mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Реальные Отзывы</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Результаты наших клиентов
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Реальный практический опыт людей, которые уже достигли поставленных целей снижения веса, омоложения кожи и повышения физической активности с нашими оригинальными препаратами.
          </p>
        </div>

        {/* Reviews Cards list layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
            >
              <div>
                {/* Visual Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                {/* Subtitle/Goal Badge */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-[11px] mb-4">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{review.targetGoal}</span>
                </div>

                {/* Review Message Text */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic mb-6">
                  "{review.text}"
                </p>
              </div>

              {/* Author footer bar */}
              <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-auto">
                <span className="font-extrabold text-slate-900 text-sm">{review.name}</span>
                <span className="text-[10px] font-mono font-bold text-slate-400">{review.date}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
