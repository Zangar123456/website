import React from 'react';
import { Phone, Mail, MapPin, ExternalLink, Activity, Info } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const waContactLink = "https://wa.me/77479668161?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%20%D1%81%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C%20%D0%B7%D0%B0%D0%BA%D0%B0%D0%B7%20%D0%B8%D0%BB%D0%B8%20%D0%BF%D0%BE%D0%BB%D1%83%D1%87%D0%B8%D1%82%D1%8C%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.";

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment: Logo and Contact Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-14">
          
          {/* Logo segment */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-neon text-white flex items-center justify-center shadow-lg shadow-brand-blue/30 shrink-0">
                <Activity className="w-4.5 h-4.5" />
              </div>
              <span className="font-sans font-extrabold text-lg sm:text-xl tracking-tight text-white">
                BIO<span className="text-brand-neon font-light">LINE</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Ваш премиальный гид и надежный дистрибьютор оригинальных биоактивных пептидов и препаратов для снижения веса, омоложения и повышения ресурсов организма по всему Казахстану.
            </p>
          </div>

          {/* Contacts grid */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="text-slate-100 font-bold text-sm tracking-wider uppercase">
              Контакты для Связи
            </h4>
            
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm">
              <a 
                href={waContactLink}
                target="_blank"
                rel="noreferrer referrer"
                className="flex items-center gap-2 hover:text-green-400 transition-colors w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                <strong>WhatsApp:</strong> +7 (747) 966-81-61
              </a>

              <a 
                href="tel:87479668161"
                className="flex items-center gap-2 hover:text-brand-neon transition-colors w-fit"
              >
                <Phone className="w-3.5 h-3.5" />
                <strong>Звонки:</strong> 8 (747) 966-81-61
              </a>

              <div className="flex items-center gap-2 w-fit">
                <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                <span>Быстрая авиа-доставка: Алматы, Астана и все регионы РК</span>
              </div>
            </div>
          </div>

          {/* Anchor Nav shortcuts */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-slate-100 font-bold text-sm tracking-wider uppercase">
              Навигация
            </h4>
            
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#catalog" className="hover:text-white transition-colors">Каталог</a>
              <a href="#advantages" className="hover:text-white transition-colors">О качестве</a>
              <a href="#quiz" className="hover:text-white transition-colors">Подбор дозировки</a>
              <a href="#faq" className="hover:text-white transition-colors">F.A.Q</a>
              <a href="#reviews" className="hover:text-white transition-colors">Отзывы клиентов</a>
            </div>
          </div>

        </div>

        {/* Middle Segment: Strict Medical Warning Disclaimer */}
        <div className="border-t border-b border-slate-800 py-6 mb-8 flex items-start gap-3.5">
          <Info className="w-6 h-6 text-brand-neon shrink-0 mt-0.5" />
          <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
            <strong>ДИСКЛЕЙМЕР О НЕОБХОДИМОСТИ КОНСУЛЬТАЦИИ:</strong> Информация, предоставленная на данном интернет-ресурсе, носит исключительно ознакомительный/информационный характер и не заменяет полноценную медицинскую консультацию врача. Представленные биохимические препараты и пептиды имеют индивидуальные фармакологические особенности действия и противопоказания. Перед началом терапевтического курса, расчетом дозировки препаративных форм и схем приема обязательно проконсультируйтесь с лечащим профильным врачом-терапевтом, эндокринологом или диетологом. Не занимайтесь самолечением. Мы не несем ответственности за последствия неквалифицированного самовольного приема препаратов. Только для лиц старше 18 лет.
          </p>
        </div>

        {/* Bottom copyright segment */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© {currentYear} BIOLINE Peptides & Biohacking. Все права защищены.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-450 transition-colors cursor-pointer">Политика конфиденциальности</span>
            <span className="hover:text-slate-450 transition-colors cursor-pointer">Пользовательское соглашение</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
