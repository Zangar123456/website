import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, ChevronRight, RefreshCw, MessageCircle, ClipboardCheck, ArrowLeft, Trophy } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: {
    label: string;
    value: string;
    recommendation: string; // Product ID prefix recommendation
  }[];
}

export const QuizSection: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, { label: string; recommendation: string }>>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const questions: Question[] = [
    {
      id: 1,
      text: 'Какова ваша главная цель?',
      options: [
        { label: 'Максимально эффективное снижение веса и контроль тяги к еде', value: 'weight', recommendation: 'mounjaro' },
        { label: 'Плавное, мягкое похудение и выработка здоровых привычек', value: 'soft-weight', recommendation: 'semaric' },
        { label: 'Тотальное омоложение клеток, сияние кожи и регенерация ДНК', value: 'anti-age', recommendation: 'nadplus' },
        { label: 'Заряд клеточной энергии, выносливость и продуктивность мозга', value: 'energy', recommendation: 'motsc' }
      ]
    },
    {
      id: 2,
      text: 'Имеется ли у вас прошлый опыт применения пептидов?',
      options: [
        { label: 'Нет, подбираю свой самый первый курс', value: 'no-experience', recommendation: 'mounjaro' },
        { label: 'Да, принимал(а) Семаглутид (Оземпик, Саксенду, Семарик)', value: 'semaglutide', recommendation: 'mounjaro' },
        { label: 'Да, пробовал(а) тирзепатидные препараты', value: 'tirzepatide', recommendation: 'sadajaro' },
        { label: 'Применял(а) капельницы / витаминные комплексы (NAD+)', value: 'other', recommendation: 'nadplus' }
      ]
    },
    {
      id: 3,
      text: 'Какой желаемый результат от терапии (в кг, если худеете)?',
      options: [
        { label: 'До 5 кг (небольшая коррекция рельефа тела)', value: 'less-5', recommendation: 'semaric' },
        { label: 'От 5 до 12 кг (полноценный курс жиросжигания)', value: '5-12', recommendation: 'tirzetta' },
        { label: 'Более 12 кг (комплексная терапия снижения веса)', value: 'more-12', recommendation: 'mounjaro' },
        { label: 'Не планирую худеть, цель — энергия, фокус и омоложение', value: 'biohack', recommendation: 'nadplus' }
      ]
    },
    {
      id: 4,
      text: 'Есть ли у вас какие-либо противопоказания к приему?',
      options: [
        { label: 'Абсолютно здоров(а), прохожу общих врачей планово', value: 'healthy', recommendation: 'mounjaro' },
        { label: 'Бывают дискомфорты в ЖКТ / повышенная кислотность', value: 'gastro', recommendation: 'semaric' },
        { label: 'Имеются хронические заболевания щитовидной железы', value: 'thyroid', recommendation: 'consult' },
        { label: 'Затрудняюсь ответить, требуется индивидуальный разбор', value: 'unknown', recommendation: 'consult' }
      ]
    }
  ];

  const handleOptionSelect = (option: { label: string; recommendation: string }) => {
    setAnswers(prev => ({ ...prev, [currentStep]: option }));
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setQuizFinished(false);
  };

  // Logic to determine recommended product based on answers
  const computeRecommendation = () => {
    // If there's an thyroid/high consult answer, strongly advise direct consultation
    if (answers[3]?.recommendation === 'consult') {
      return {
        title: 'Индивидуальная Консультация Специалиста',
        desc: 'Исходя из особенностей вашего организма, вам требуется первоначальный детальный разбор и аудит медицинских анализов экспертом. Мы подберем индивидуальные безопасные протоколы.',
        badge: 'Спец-Протокол',
        productName: 'Индивидуальный протокол',
        pills: 'Требуется разбор анализов'
      };
    }

    // Default counting to find the most chosen recommendation
    const recs = Object.keys(answers).map(key => answers[Number(key)].recommendation);
    const counts = recs.reduce((acc, r) => {
      acc[r] = (acc[r] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    let highestRec = 'mounjaro';
    let maxCount = 0;
    for (const [key, count] of Object.entries(counts)) {
      const currentCount = count as number;
      if (currentCount > maxCount && key !== 'consult') {
        maxCount = currentCount;
        highestRec = key;
      }
    }

    switch (highestRec) {
      case 'mounjaro':
        return {
          title: 'Мунжаро (Mounjaro)',
          desc: 'Лучший выбор для максимально эффективного снижения веса и долгосрочного контроля над чувством голода. Двойное действие блокирует лишние калории и разгоняет здоровый липолиз.',
          badge: 'Рекомендация №1 по снижению веса',
          productName: 'Mounjaro (Мунжаро)',
          pills: 'Рекомендовано начать с 2.5 мг'
        };
      case 'semaric':
        return {
          title: 'Семарик (Semaglutide)',
          desc: 'Превосходно подходит для мягкого контроля калорийности порций и создания правильных привычек без жестких гастрономических срывов. Мягко подавляет привычный голод.',
          badge: 'Оптимально для деликатного старта',
          productName: 'Semaric (Семарик)',
          pills: 'Рекомендовано начать с 1 мг'
        };
      case 'tirzetta':
        return {
          title: 'Тирзетта / Сэджаро',
          desc: 'Сбалансированные высокоэффективные регуляторы метаболизма. Гарантируют быстрое сжигание локальных жировых отложений при строгом сохранении мышечных волокон.',
          badge: 'Фокус на плоский живот',
          productName: 'Tirzetta / Sadajaro',
          pills: 'Рекомендовано начать с 2.5 мг'
        };
      case 'nadplus':
        return {
          title: 'NAD+ (Никотинамид)',
          desc: 'Легендарное клеточное омоложение и очищение ума. Если вес в норме, терапия NAD+ запустит энергетическую регенерацию, подарит крепкий сон и идеальное сияние кожи.',
          badge: 'Премиум Biohacking & Anti-Age',
          productName: 'NAD+ (Омоложение)',
          pills: 'Рекомендовано начать с 200 мг'
        };
      case 'motsc':
        return {
          title: 'MOTS-C (Митохондриальный пептид)',
          desc: 'Сымитирует метаболический эффект спортивных нагрузок. Запустит утилизацию сахара мышцами, повысит выносливость миокарда и обеспечит здоровые суставы.',
          badge: 'Заряд Клеточной Выносливости',
          productName: 'MOTS-C (Выносливость)',
          pills: 'Рекомендован курс 3 мл'
        };
      default:
        return {
          title: 'Мунжаро (Mounjaro)',
          desc: 'Мировой золотой стандарт для снижения веса и тотальной разгрузки инсулярного аппарата.',
          badge: 'Золотой стандарт',
          productName: 'Mounjaro (Мунжаро)',
          pills: 'Рекомендовано 2.5 мг'
        };
    }
  };

  const recommendation = quizFinished ? computeRecommendation() : null;

  const getWhatsAppQuizLink = () => {
    if (!recommendation) return '';
    const textPart1 = `Здравствуйте! Я прошел опрос на вашем сайте для подбора препарата.\n\n`;
    const textPart2 = `🎯 Мои ответы:\n` + 
      questions.map((q, idx) => `— ${q.text} ${answers[idx]?.label ?? ''}`).join('\n') + `\n\n`;
    const textPart3 = `🏆 Рекомендованный результат: ${recommendation.title} (${recommendation.pills}). С кем могу обсудить детали?`;
    
    return `https://wa.me/77479668161?text=${encodeURIComponent(textPart1 + textPart2 + textPart3)}`;
  };

  const progressPercentage = ((currentStep + (quizFinished ? 1 : 0)) / questions.length) * 100;

  return (
    <section id="quiz" className="py-20 bg-slate-50 relative overflow-hidden">
      
      {/* Absolute decor grids */}
      <div className="absolute -top-10 left-10 w-72 h-72 rounded-full bg-blue-100/40 opacity-30 blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title block */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 text-brand-neon font-mono text-xs font-bold tracking-wider uppercase mb-3">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Интеллектуальный помощник</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Индивидуальный подбор пептидного курса
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto mt-2">
            Ответьте на 4 простых вопроса, и экспертная система порекомендует препарат, оптимально подходящий вашим целям и физическому состоянию.
          </p>
        </div>

        {/* Wizard Main Panel */}
        <div className="relative glass-panel rounded-3xl glow-shadow border border-slate-200/80 p-6 sm:p-10 bg-white min-h-[360px] flex flex-col justify-between">
          
          {/* Top Progress and Back Button Bar */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              {!quizFinished && currentStep > 0 && (
                <button
                  onClick={handlePrevStep}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-4.5 h-4.5" />
                </button>
              )}
              <span className="text-xs font-mono font-bold text-slate-400">
                {quizFinished ? 'Тест пройден!' : `Вопрос ${currentStep + 1} из ${questions.length}`}
              </span>
            </div>
            
            {/* Progress Bar indicator */}
            <div className="w-24 sm:w-32 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-brand-blue to-brand-neon transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!quizFinished ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="flex-grow flex flex-col justify-center"
              >
                {/* Question */}
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-6 flex items-start gap-2.5 leading-tight">
                  <span className="w-6 h-6 rounded-full bg-brand-blue/10 text-brand-blue font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {currentStep + 1}
                  </span>
                  <span>{questions[currentStep].text}</span>
                </h3>

                {/* Options List layout */}
                <div className="space-y-3">
                  {questions[currentStep].options.map((opt, idx) => {
                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(opt)}
                        className="w-full text-left p-4 rounded-2xl border border-slate-200 hover:border-brand-blue hover:bg-blue-50/15 cursor-pointer outline-none transition-all duration-200 hover:scale-[1.01] active:scale-99 flex justify-between items-center group font-medium text-slate-700 hover:text-slate-900"
                      >
                        <span className="text-sm sm:text-base pr-4">{opt.label}</span>
                        <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-all" />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 flex flex-col items-center"
              >
                {/* Finish Result view details */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-blue to-brand-neon flex items-center justify-center text-white shadow-lg shadow-brand-blue/25 mb-5">
                  <Trophy className="w-8 h-8 animate-bounce" />
                </div>

                <div className="inline-flex py-1 px-3 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[10px] uppercase font-bold tracking-widest mb-4">
                  {recommendation?.badge}
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                  Подобрано: {recommendation?.title}
                </h3>

                <p className="text-sm text-slate-500 max-w-lg mb-4 leading-relaxed font-sans">
                  {recommendation?.desc}
                </p>

                <div className="px-4 py-2 bg-slate-100 rounded-xl border border-slate-200 mb-8 max-w-sm">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    {recommendation?.pills}
                  </span>
                </div>

                {/* Dual CTA for Quiz Result */}
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                  <a
                    id="quiz_result_wa"
                    href={getWhatsAppQuizLink()}
                    target="_blank"
                    rel="noreferrer referrer"
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold text-base sm:text-lg rounded-2xl shadow-xl shadow-green-500/25 transition-transform active:scale-98 cursor-pointer text-center"
                  >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    <span>Получить разбор в WhatsApp</span>
                  </a>

                  <button
                    onClick={resetQuiz}
                    className="flex items-center justify-center gap-2 px-5 py-4 border border-slate-300 hover:border-slate-500 text-slate-600 rounded-2xl font-bold text-sm bg-white cursor-pointer active:scale-98 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Пройти заново</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
