import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, CheckCircle2, ChevronRight, Activity, Filter, Info } from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product, DosagePrice } from '../types';

export const CatalogSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'weight-loss' | 'anti-aging' | 'energy'>('all');
  
  // Track selected dosage ID for each product
  const [selectedDosages, setSelectedDosages] = useState<Record<string, string>>({
    mounjaro: 'mj-2.5',
    semaric: 'sm-1',
    sadajaro: 'sj-2.5',
    tirzetta: 'tz-2.5',
    motsc: 'mots-3',
    nadplus: 'nad-200'
  });

  const categories = [
    { id: 'all', name: 'Все препараты' },
    { id: 'weight-loss', name: 'Снижение веса' },
    { id: 'energy', name: 'Клеточная энергия' },
    { id: 'anti-aging', name: 'Омоложение (Anti-Age)' }
  ] as const;

  // Filter products based on selected tab
  const filteredProducts = PRODUCTS.filter(p => selectedCategory === 'all' || p.category === selectedCategory);

  const handleDosageSelect = (productId: string, dosageId: string) => {
    setSelectedDosages(prev => ({ ...prev, [productId]: dosageId }));
  };

  const getActiveDosage = (product: Product): DosagePrice => {
    const activeId = selectedDosages[product.id];
    return product.dosages.find(d => d.id === activeId) || product.dosages[0];
  };

  const formatPrice = (price: number): string => {
    return price.toLocaleString('ru-RU') + ' ₸';
  };

  const generateWhatsAppLink = (product: Product, selectedDosage: DosagePrice) => {
    const baseText = `Здравствуйте! Хочу заказать препарат ${product.name} в дозировке ${selectedDosage.dosage} по цене ${formatPrice(selectedDosage.price)}. Проконсультируйте меня, пожалуйста, о способах оплаты и доставки.`;
    return `https://wa.me/77479668161?text=${encodeURIComponent(baseText)}`;
  };

  return (
    <section id="catalog" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-brand-blue font-mono text-xs font-bold tracking-wider uppercase mb-4">
            <Activity className="w-3.5 h-3.5" />
            <span>Каталог продукции</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Сертифицированные пептиды и препараты
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">
            Выберите необходимый препарат из нашего каталога. Укажите дозировку прямо в карточке товара, чтобы мгновенно увидеть актуальную стоимость и оформить быстрый заказ по WhatsApp.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 cursor-pointer outline-none flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-brand-blue to-brand-neon text-white shadow-md shadow-brand-blue/25 scale-[1.02]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
              }`}
            >
              {cat.id === 'all' && <Filter className="w-3.5 h-3.5" />}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const activeDosage = getActiveDosage(product);
              const isPopular = product.isPopular;

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 bg-white hover:bg-slate-50 border transition-all duration-300 group ${
                    isPopular 
                      ? 'border-brand-blue/30 shadow-[0_10px_35px_rgba(37,99,235,0.06)] ring-1 ring-brand-blue/10 bg-gradient-to-b from-white to-blue-50/10' 
                      : 'border-slate-200 shadow-sm hover:shadow-xl hover:shadow-slate-100'
                  }`}
                >
                  
                  {/* Popular Tag Badge */}
                  <div className="flex justify-between items-start mb-5">
                    <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg ${
                      isPopular 
                        ? 'bg-brand-blue text-white shadow-sm' 
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {product.tag}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      {product.category === 'weight-loss' && 'Контроль веса'}
                      {product.category === 'energy' && 'Клетки & Энергия'}
                      {product.category === 'anti-aging' && 'Anti-Age Терапия'}
                    </span>
                  </div>

                  {/* Product Title and Subhead */}
                  <div className="mb-4">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-brand-blue transition-colors">
                      {product.name}
                    </h3>
                    {product.subName && (
                      <p className="text-xs font-mono font-semibold text-slate-400 -mt-0.5">
                        {product.subName}
                      </p>
                    )}
                  </div>

                  {/* Product Description */}
                  <p className="text-slate-500 font-sans text-xs sm:text-sm leading-relaxed mb-5 flex-grow">
                    {product.description}
                  </p>

                  {/* Bullet Benefits List */}
                  <div className="space-y-2 mb-6 border-b border-dashed border-slate-200/80 pb-5">
                    {product.benefits.slice(0, 3).map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-600 font-medium">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Dosage Selector Segment */}
                  <div className="mb-6">
                    <span className="block text-slate-400 font-mono text-[10px] uppercase font-bold tracking-widest mb-2.5">
                      Доступные Дозировки:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.dosages.map((dos) => (
                        <button
                          key={dos.id}
                          onClick={() => handleDosageSelect(product.id, dos.id)}
                          className={`px-3 py-1.5 rounded-lg font-bold text-[11px] sm:text-xs tracking-wider transition-all duration-150 cursor-pointer outline-none border ${
                            activeDosage.id === dos.id
                              ? 'bg-slate-900 border-slate-900 text-white shadow-sm scale-102'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                          }`}
                        >
                          {dos.dosage}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Section and Dynamic Link Call-to-action Button */}
                  <div className="mt-auto">
                    <div className="flex items-baseline justify-between mb-4 bg-slate-100/40 p-3 rounded-xl border border-slate-200/40">
                      <span className="text-xs font-mono text-slate-500 font-semibold">Цена:</span>
                      <motion.span 
                        key={activeDosage.id}
                        initial={{ opacity: 0, y: -2 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-stone-900 font-extrabold text-lg sm:text-xl tracking-tight"
                      >
                        {formatPrice(activeDosage.price)}
                      </motion.span>
                    </div>

                    <a
                      id={`buy_cta_wa_${product.id}`}
                      href={generateWhatsAppLink(product, activeDosage)}
                      target="_blank"
                      rel="noreferrer referrer"
                      className="relative flex items-center justify-center gap-2 w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white font-bold text-sm sm:text-base rounded-2xl shadow-md hover:shadow-xl hover:shadow-green-500/15 transition-all text-center select-none active:scale-98 cursor-pointer"
                    >
                      <ShoppingCart className="w-4.5 h-4.5" />
                      <span>Заказать в WhatsApp</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Warning Badge under the catalog */}
        <div className="mt-14 max-w-3xl mx-auto flex items-center gap-3.5 p-4 bg-blue-50/45 border border-blue-100/80 rounded-2xl font-sans">
          <Info className="w-6 h-6 text-brand-blue shrink-0" />
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Важное примечание:</strong> Точные схемы приема, дозы и длительность курсов назначаются строго индивидуально на основании вашей анкеты, анамнеза и предварительных биохимических анализов. Напишите нам, чтобы получить квалифицированную консультацию в WhatsApp по противопоказаниям и сочетаемости.
          </p>
        </div>

      </div>
    </section>
  );
};
