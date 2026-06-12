import React from 'react';
import { ShieldCheck, Truck, Users, Award, Star } from 'lucide-react';
import { ADVANTAGES } from '../data';

export const Advantages: React.FC = () => {
  const iconsList = [
    <Award className="w-6 h-6 text-brand-blue" />,
    <Truck className="w-6 h-6 text-brand-blue" />,
    <Users className="w-6 h-6 text-brand-blue" />,
    <ShieldCheck className="w-6 h-6 text-brand-blue" />
  ];

  return (
    <section id="advantages" className="py-20 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-500 font-mono text-xs font-bold tracking-wider uppercase mb-4 border">
            Стандарты Качества
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Почему клиенты доверяют BIOLINE
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Мы не просто продаем препараты — мы выстраиваем бескомпромиссную систему контроля подлинности, бережной логистики и индивидуального ведения каждого покупателя.
          </p>
        </div>

        {/* Bento/Grid representation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ADVANTAGES.map((adv, idx) => (
            <div
              key={idx}
              className="relative rounded-3xl p-6 sm:p-8 bg-slate-50 border border-slate-100 shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1 duration-300 flex flex-col gap-4"
            >
              
              {/* Icon Capsule */}
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center text-brand-blue shadow-sm">
                {iconsList[idx] || <Star className="w-6 h-6" />}
              </div>

              <div>
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-2">
                  {adv.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {adv.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
