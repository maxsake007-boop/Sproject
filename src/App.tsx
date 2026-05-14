/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Info, 
  Maximize2 as SquareFoot, 
  Building2 as Apartment, 
  Paintbrush as FormatPaint, 
  Star,
  Share2,
  Plus,
  Minus,
  X,
  Footprints as Stairs,
  ArrowUpCircle as Elevator
} from 'lucide-react';
import { 
  RenovationData, 
  OBJECT_TYPES, 
  ROOM_OPTIONS, 
  SERVICE_OPTIONS, 
  HEATING_OPTIONS,
  ServiceType,
  UnderfloorHeatingLocation
} from './types';

// Using names that match provided icons if available, otherwise standard lucide icons
const Icon = ({ name, className }: { name: string, className?: string }) => {
  switch (name) {
    case 'square_foot': return <SquareFoot className={className} />;
    case 'apartment': return <Apartment className={className} />;
    case 'format_paint': return <FormatPaint className={className} />;
    case 'star': return <Star className={className} />;
    case 'info': return <Info className={className} />;
    case 'share': return <Share2 className={className} />;
    case 'arrow_back': return <ArrowLeft className={className} />;
    case 'arrow_forward': return <ArrowRight className={className} />;
    case 'add': return <Plus className={className} />;
    case 'remove': return <Minus className={className} />;
    case 'close': return <X className={className} />;
    case 'stairs': return <Stairs className={className} />;
    case 'elevator': return <Elevator className={className} />;
    default: return <Info className={className} />;
  }
};

type Step = 
  | 'splash' 
  | 'object_type' 
  | 'rooms' 
  | 'area' 
  | 'services' 
  | 'floor' 
  | 'heating' 
  | 'windows' 
  | 'bath_to_shower' 
  | 'result';

const STEPS: Step[] = [
  'splash',
  'object_type',
  'rooms',
  'area',
  'services',
  'floor',
  'heating',
  'windows',
  'bath_to_shower',
  'result'
];

export default function App() {
  const [currentStep, setCurrentStep] = useState<Step>('splash');
  const [data, setData] = useState<RenovationData>({
    objectType: 'new_building',
    rooms: 1,
    area: 45,
    services: [],
    floor: 4,
    hasElevator: true,
    underfloorHeating: [],
    windowsToReplace: 0,
    convertBathToShower: false
  });

  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({ firstName: '', lastName: '', phone: '' });

  const stepIndex = STEPS.indexOf(currentStep);
  const progress = Math.round((stepIndex / (STEPS.length - 1)) * 100);

  const next = () => {
    const nextIdx = stepIndex + 1;
    if (nextIdx < STEPS.length) setCurrentStep(STEPS[nextIdx]);
    else if (currentStep === 'result') setIsLeadModalOpen(true);
  };

  const back = () => {
    const prevIdx = stepIndex - 1;
    if (prevIdx >= 0) setCurrentStep(STEPS[prevIdx]);
    else if (currentStep === 'splash') { /* do nothing */ }
  };

  const updateData = (updates: Partial<RenovationData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const toggleService = (id: ServiceType) => {
    const services = data.services.includes(id)
      ? data.services.filter(s => s !== id)
      : [...data.services, id];
    updateData({ services });
  };

  const toggleHeating = (id: UnderfloorHeatingLocation) => {
    if (id === 'none') {
      updateData({ underfloorHeating: ['none'] });
      return;
    }
    const current = data.underfloorHeating.filter(h => h !== 'none');
    const underfloorHeating = current.includes(id)
      ? current.filter(h => h !== id)
      : [...current, id];
    updateData({ underfloorHeating: underfloorHeating.length ? underfloorHeating : [] });
  };

  const calculateCost = () => {
    let baseRate = 2000000;
    if (data.objectType === 'full_renovation') baseRate = 2500000;
    if (data.objectType === 'house') baseRate = 2800000;
    
    let total = data.area * baseRate;
    total += data.services.length * 15000000;
    total += data.underfloorHeating.filter(h => h !== 'none').length * 5000000;
    total += data.windowsToReplace * 35000000;
    if (data.convertBathToShower) total += 12000000;
    
    const min = Math.round(total * 0.9 / 1000000) * 1000000;
    const max = Math.round(total * 1.1 / 1000000) * 1000000;
    
    return { min, max };
  };

  const cost = calculateCost();

  const resetApp = () => {
    setCurrentStep('splash');
    setData({
      objectType: 'new_building',
      rooms: 1,
      area: 45,
      services: [],
      floor: 4,
      hasElevator: true,
      underfloorHeating: [],
      windowsToReplace: 0,
      convertBathToShower: false
    });
    setIsLeadModalOpen(false);
    setLeadForm({ firstName: '', lastName: '', phone: '' });
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface font-sans selection:bg-brand-primary/30">
      {/* Header */}
      {currentStep !== 'splash' && currentStep !== 'result' && (
        <header className="fixed top-0 w-full z-50 bg-[#0F0F11]/90 backdrop-blur-2xl border-b border-white/5 flex items-center h-16 px-8">
          <div className="flex items-center w-full gap-8">
            <button 
              onClick={back}
              className="text-brand-primary hover:bg-white/5 transition-colors p-2 rounded-full active:scale-95 border border-white/10"
            >
              <Icon name="arrow_back" className="w-5 h-5" />
            </button>
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex justify-between items-center px-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                  Step {stepIndex} / {STEPS.length - 2}
                </span>
                <span className="font-mono text-[10px] tracking-widest text-[#C5A059]">{progress}%</span>
              </div>
              <div className="w-full bg-white/5 h-[1px] relative overflow-hidden">
                <motion.div 
                  className="bg-[#C5A059] h-full absolute top-0 left-0"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </header>
      )}

      {currentStep === 'result' && (
         <header className="fixed top-0 w-full z-50 bg-[#0F0F11]/90 backdrop-blur-2xl border-b border-white/5 flex items-center h-16 px-8">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6">
              <button 
                onClick={back}
                className="text-brand-primary hover:bg-white/5 transition-colors p-2 rounded-full active:scale-95 border border-white/10"
              >
                <Icon name="arrow_back" className="w-5 h-5" />
              </button>
              <h1 className="font-serif italic text-lg tracking-wide text-white">Investment Summary</h1>
            </div>
            <button className="text-white/40 hover:text-white transition-colors p-2 rounded-full active:scale-95">
              <Icon name="share" className="w-5 h-5" />
            </button>
          </div>
        </header>
      )}

      <main className={`flex-grow flex flex-col ${currentStep === 'splash' ? '' : 'pt-24 pb-32 px-6'}`}>
        <AnimatePresence mode="wait">
          <motion.section
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`max-w-xl mx-auto w-full ${currentStep === 'splash' ? 'max-w-none' : ''}`}
          >
            {currentStep === 'splash' && (
              <div className="min-h-screen flex flex-col relative overflow-hidden bg-brand-surface">
                <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none" />
                
                <header className="fixed top-0 w-full z-50 flex items-center justify-center h-16 backdrop-blur-md bg-brand-surface/80 border-b border-brand-outline">
                  <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center font-bold text-xs tracking-tighter">R</div>
                </header>

                <div className="flex-grow flex flex-col items-center justify-center px-6 pt-24 pb-32">
                  <div className="w-full max-w-sm flex flex-col gap-10 z-10">
                    <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl glass-card inner-hairline">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxhoVX-OY8OUwf8PHwxkvDt7Q_exA4Xf0FW55vZY86hdNS9jOTQ-Dt6p8i6_3I8jotfziMOacle_KouCH4RozzCqQCxKRo_zEt_yiz47AWhWirYM4FA-piRXRdYxl0SRzFbMMttPupDvOt4lpNjcX6-FTuTsavcGlQmnz8j43TMi5ht2gSeYwkzEJKzkIJy_64g0DagnSvN5rLQJVm4RC98G1Wysk59p5eTDIgn961ISrlwTdfk5EUfbkj-M_U7zRXUDRT3GMY-K8"
                        alt="Luxury interior"
                        className="w-full h-full object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-transparent to-transparent opacity-60" />
                      <div className="absolute top-8 left-8 text-white">
                        <span className="text-[10px] uppercase tracking-[0.3em] font-mono opacity-80">Renova Editorial</span>
                        <h2 className="text-4xl font-serif italic font-light mt-3 leading-tight">The Art of <br /> Luxury Refined</h2>
                      </div>
                    </div>

                    <div className="text-center flex flex-col gap-6">
                      <h1 className="text-3xl md:text-4xl font-serif font-light tracking-tight italic">Ваш проект. Наше мастерство.</h1>
                      <p className="text-brand-on-surface-variant leading-relaxed opacity-60 max-w-[320px] mx-auto text-sm tracking-wide">Рассчитайте стоимость вашего будущего пространства в соответствии с высокими стандартами качества.</p>
                    </div>
                  </div>
                </div>

                <footer className="fixed bottom-0 w-full px-8 pb-10 pt-6 bg-brand-surface/90 backdrop-blur-2xl border-t border-brand-outline flex justify-center z-50">
                  <button 
                    onClick={next}
                    className="flex items-center justify-center w-full max-w-md h-14 bg-brand-primary text-brand-on-primary rounded-full font-bold text-xs uppercase tracking-[0.2em] active:scale-[0.98] transition-all hover:opacity-90 gap-3 shadow-2xl shadow-brand-primary/20"
                  >
                    Начать расчёт
                    <Icon name="arrow_forward" className="w-4 h-4" />
                  </button>
                </footer>
              </div>
            )}

            {currentStep === 'object_type' && (
              <div className="flex flex-col gap-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Категория 01</span>
                  <h1 className="text-3xl md:text-4xl font-serif italic font-light tracking-tight">Какой тип объекта?</h1>
                  <p className="text-brand-on-surface-variant mt-3 text-sm opacity-60 tracking-wide">Архитектурная основа вашего пространства</p>
                </div>
                
                <div className="grid grid-cols-1 gap-5">
                  {OBJECT_TYPES.map(type => (
                    <button
                      key={type.id}
                      onClick={() => updateData({ objectType: type.id })}
                      className={`glass-card rounded-2xl p-5 flex items-center gap-6 transition-all duration-500 text-left active:scale-[0.98] ${data.objectType === type.id ? 'border-brand-primary ring-1 ring-brand-primary bg-brand-primary/[0.03]' : ''}`}
                    >
                      <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border border-brand-outline/20">
                        <img src={type.image} alt={type.title} className={`w-full h-full object-cover transition-all duration-700 ${data.objectType === type.id ? 'grayscale-0 scale-110' : 'grayscale'}`} />
                      </div>
                      <div className="flex-grow">
                        <h3 className={`text-lg font-serif italic transition-colors ${data.objectType === type.id ? 'text-brand-primary' : ''}`}>{type.title}</h3>
                        <p className="text-xs text-brand-on-surface-variant mt-1.5 opacity-60 leading-relaxed font-light">{type.subtitle}</p>
                      </div>
                      {data.objectType === type.id && (
                        <div className="w-8 h-8 rounded-full border border-brand-primary flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-brand-primary" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 'rooms' && (
              <div className="flex flex-col gap-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Параметры 02</span>
                  <h1 className="text-3xl md:text-4xl font-serif italic font-light tracking-tight">Сколько комнат?</h1>
                  <p className="text-brand-on-surface-variant mt-3 text-sm opacity-60 tracking-wide leading-relaxed">Силуэт вашего будущего жилого пространства</p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {ROOM_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => updateData({ rooms: opt.id })}
                      className={`glass-card rounded-2xl overflow-hidden flex flex-col transition-all duration-500 text-left active:scale-[0.98] ${data.rooms === opt.id ? 'border-brand-primary ring-1 ring-brand-primary bg-brand-primary/[0.03]' : ''}`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img src={opt.image} alt={opt.label} className={`w-full h-full object-cover transition-all duration-700 ${data.rooms === opt.id ? 'grayscale-0 scale-110' : 'grayscale'}`} />
                      </div>
                      <div className="p-5 flex justify-between items-center">
                        <span className={`font-serif italic text-lg transition-colors ${data.rooms === opt.id ? 'text-brand-primary' : ''}`}>{opt.label}</span>
                        {data.rooms === opt.id && <div className="w-2 h-2 rounded-full bg-brand-primary" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="glass-card rounded-3xl p-8 border-white/5 bg-white/[0.01]">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-mono text-brand-on-surface-variant opacity-40 mb-5 block">Custom Configuration</label>
                  <input 
                    type="number"
                    value={data.rooms}
                    onChange={(e) => updateData({ rooms: Number(e.target.value) })}
                    placeholder="Укажите количество"
                    className="w-full bg-transparent border-b border-brand-primary/20 py-3 text-2xl font-serif italic focus:outline-none focus:border-brand-primary transition-colors text-brand-primary placeholder:text-brand-surface-bright"
                  />
                </div>
              </div>
            )}

            {currentStep === 'area' && (
              <div className="flex flex-col gap-12">
                 <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Параметры 03</span>
                  <h1 className="text-3xl md:text-4xl font-serif italic font-light tracking-tight">Общая площадь?</h1>
                  <p className="text-brand-on-surface-variant mt-3 text-sm opacity-60 tracking-wide">Пространство для реализации ваших идей</p>
                </div>

                <div className="flex flex-col items-center justify-center py-4">
                  <div className="w-full max-w-md glass-card rounded-[48px] p-16 flex flex-col items-center relative overflow-hidden group border-white/5">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-brand-primary/5 blur-3xl rounded-full" />
                    
                    <div className="flex items-baseline gap-4 mb-10">
                      <input 
                        type="number"
                        autoFocus
                        value={data.area}
                        onChange={(e) => updateData({ area: Number(e.target.value) })}
                        className="bg-transparent border-none text-center font-serif italic font-light text-7xl text-brand-primary w-56 focus:ring-0 placeholder:text-white/5 transition-all"
                      />
                      <span className="text-3xl font-serif italic text-brand-on-surface-variant/40">m²</span>
                    </div>

                    <div className="flex items-center gap-3 bg-white/[0.02] px-8 py-3 rounded-full border border-white/5 backdrop-blur-md">
                      <Icon name="info" className="w-3 h-3 text-brand-primary" />
                      <span className="text-[10px] uppercase tracking-widest font-mono text-brand-on-surface-variant opacity-60">Исключая террасы</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5 mt-10 w-full max-w-md">
                    <div className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center text-center group border-white/5">
                      <div className="w-14 h-14 bg-white/[0.02] border border-white/5 rounded-full flex items-center justify-center text-brand-primary/60 mb-4 transition-colors group-hover:text-brand-primary">
                        <Icon name="square_foot" className="w-6 h-6" />
                      </div>
                      <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-brand-on-surface-variant opacity-40">Precision Draft</span>
                    </div>
                    <div className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center text-center group border-white/5">
                      <div className="w-14 h-14 bg-white/[0.02] border border-white/5 rounded-full flex items-center justify-center text-brand-primary/60 mb-4 transition-colors group-hover:text-brand-primary">
                        <Icon name="apartment" className="w-6 h-6" />
                      </div>
                      <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-brand-on-surface-variant opacity-40">Urban Context</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 'services' && (
              <div className="flex flex-col gap-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Состав работ 04</span>
                  <h1 className="text-3xl md:text-4xl font-serif italic font-light tracking-tight">Что включить?</h1>
                  <p className="text-brand-on-surface-variant mt-3 text-sm opacity-60 tracking-wide">Персонализируйте объем вашего проекта</p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {SERVICE_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => toggleService(opt.id)}
                      className={`glass-card rounded-2xl p-6 flex flex-col items-start gap-5 transition-all duration-500 text-left relative active:scale-[0.98] border-white/5 ${data.services.includes(opt.id) ? 'border-brand-primary ring-1 ring-brand-primary bg-brand-primary/[0.03]' : ''}`}
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden mb-2 border border-white/5 p-1 bg-white/[0.02]">
                        <img src={opt.image} alt={opt.label} className={`w-full h-full object-cover transition-all duration-700 ${data.services.includes(opt.id) ? 'grayscale-0 opacity-100' : 'grayscale opacity-40'}`} />
                      </div>
                      <span className={`font-serif italic text-lg leading-tight transition-colors ${data.services.includes(opt.id) ? 'text-brand-primary' : ''}`}>{opt.label}</span>
                      {data.services.includes(opt.id) && (
                        <div className="absolute top-5 right-5 w-6 h-6 rounded-full bg-brand-primary/10 border border-brand-primary/40 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 'floor' && (
              <div className="flex flex-col gap-12">
                <div className="text-center">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Локация 05</span>
                  <h1 className="text-3xl md:text-4xl font-serif italic font-light tracking-tight">На каком этаже?</h1>
                  <p className="text-brand-on-surface-variant mt-3 text-sm opacity-60 tracking-wide max-w-xs mx-auto">Для детального планирования логистики доставки материалов</p>
                </div>

                <div className="flex flex-col items-center gap-10">
                  <div className="glass-card rounded-[32px] p-10 flex items-center justify-between w-full max-w-sm border-white/5 bg-white/[0.01]">
                    <button 
                      onClick={() => updateData({ floor: Math.max(1, data.floor - 1) })}
                      className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-brand-primary hover:bg-white/5 transition-all active:scale-90"
                    >
                      <Icon name="remove" className="w-5 h-5" />
                    </button>
                    <div className="flex flex-col items-center">
                      <span className="text-7xl font-serif italic font-light text-brand-primary tabular-nums">{data.floor}</span>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-on-surface-variant opacity-40 mt-2">level</span>
                    </div>
                    <button 
                       onClick={() => updateData({ floor: Math.min(100, data.floor + 1) })}
                      className="w-16 h-16 rounded-full bg-brand-primary text-brand-on-primary flex items-center justify-center hover:opacity-90 transition-all active:scale-90 shadow-xl shadow-brand-primary/20"
                    >
                      <Icon name="add" className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex gap-6 text-[9px] uppercase font-mono tracking-[0.2em] opacity-30">
                    <span>Range: 1 — 100</span>
                  </div>

                  <div className="grid grid-cols-2 gap-5 w-full max-w-lg">
                    <button
                      onClick={() => updateData({ hasElevator: true })}
                      className={`glass-card rounded-3xl p-6 flex flex-col items-center gap-5 transition-all duration-500 relative border-white/5 ${data.hasElevator ? 'border-brand-primary ring-1 ring-brand-primary bg-brand-primary/[0.03]' : ''}`}
                    >
                      <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#0A0A0B]">
                         <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBaUeMqjpXWihFdbejW4qdW2mz3k5WblKxbycxIfSo1wMSqYqtjvBeg0DTD7JxcS4HYYra7ell0WA3K1K87AP3jyET-O2yD-qKol2cWishusEyjodPN7C5_WHISt_DrLfdOPk2rno4H8R20x5qJFIvFUdWhImFTztupoUjhdBmgzQ2j6FC_DmY5dmhQcmD0sV5C7e1o1wHGLP-jMrMd8aT_Ci765QepzXjyA2xv4lvGw0jCdWXAV-BitN6_Ooi_IHWz8Dtqfb5QAc" alt="Elevator" className={`w-full h-full object-cover transition-all duration-700 ${data.hasElevator ? 'grayscale-0 opacity-80' : 'grayscale opacity-20'}`} />
                      </div>
                      <span className={`font-serif italic text-lg transition-colors ${data.hasElevator ? 'text-brand-primary' : ''}`}>Лифт</span>
                      {data.hasElevator && (
                        <div className="absolute bottom-6 right-6 w-2 h-2 rounded-full bg-brand-primary" />
                      )}
                    </button>
                    <button
                      onClick={() => updateData({ hasElevator: false })}
                      className={`glass-card rounded-3xl p-6 flex flex-col items-center gap-5 transition-all duration-500 relative border-white/5 ${!data.hasElevator ? 'border-brand-primary ring-1 ring-brand-primary bg-brand-primary/[0.03]' : ''}`}
                    >
                      <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#0A0A0B]">
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsSVxJDjg95T_nk9iPQ_nj-nJ3wOXLeTfiaKOx6a8Gki-_EaTfloAhH2EzP_5Azp0D0UbJx5yFM5leDKypQAn8m2tKw-2THZ_NNiA5vU9a4ULzekAGrjInU8EhTTCRciJUgRFpx_SHwx8jDtKHZs1P_jFpiGQt7xZRH1R44ZWq3NwurdEl8HnjeOrfC5RUS1JuWsr_FuC33c01S1YKxBOjUHY4M7Qxxj6ifogL30vk9-TXEPV6SV0ADlYJYC1fn2gz3Rcyt3OSyPU" alt="Stairs" className={`w-full h-full object-cover transition-all duration-700 ${!data.hasElevator ? 'grayscale-0 opacity-80' : 'grayscale opacity-20'}`} />
                      </div>
                      <span className={`font-serif italic text-lg transition-colors ${!data.hasElevator ? 'text-brand-primary' : ''}`}>Лестница</span>
                      {!data.hasElevator && (
                        <div className="absolute bottom-6 right-6 w-2 h-2 rounded-full bg-brand-primary" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 'heating' && (
              <div className="flex flex-col gap-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Комфорт 06</span>
                  <h1 className="text-3xl md:text-4xl font-serif italic font-light tracking-tight">Где нужен теплый пол?</h1>
                  <p className="text-brand-on-surface-variant mt-3 text-sm opacity-60 tracking-wide">Термальная эстетика вашего интерьера</p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {HEATING_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => toggleHeating(opt.id)}
                      className={`glass-card rounded-2xl p-6 flex flex-col items-start gap-4 transition-all duration-500 text-left active:scale-[0.98] border-white/5 ${opt.isDismiss ? 'border-dashed opacity-40 hover:opacity-100' : ''} ${data.underfloorHeating.includes(opt.id) ? 'border-brand-primary bg-brand-primary/[0.03] ring-1 ring-brand-primary opacity-100' : ''}`}
                    >
                      <div className="w-full aspect-square rounded-xl overflow-hidden mb-2 bg-[#0A0A0B] relative border border-white/5">
                        {opt.image ? (
                          <>
                            <img src={opt.image} alt={opt.label} className={`w-full h-full object-cover transition-all duration-700 ${data.underfloorHeating.includes(opt.id) ? 'grayscale-0 opacity-80' : 'grayscale opacity-20'}`} />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] to-transparent opacity-60" />
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Icon name="close" className="w-10 h-10 text-white opacity-10" />
                          </div>
                        )}
                      </div>
                      <span className={`font-serif italic text-lg leading-tight transition-colors ${data.underfloorHeating.includes(opt.id) ? 'text-brand-primary' : ''}`}>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 'windows' && (
              <div className="flex flex-col gap-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Окна 07</span>
                  <h1 className="text-3xl md:text-4xl font-serif italic font-light tracking-tight">Замена остекления?</h1>
                  <p className="text-brand-on-surface-variant mt-3 text-sm opacity-60 tracking-wide leading-relaxed">Интеграция естественного света в ваш интерьер</p>
                </div>
                
                <div className="relative w-full aspect-video rounded-3xl overflow-hidden glass-card border-white/5 group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmPSPdtIJ8SueDchyeBegj5jPSY1sq8qvK1vXAUTNO9Qxtp6y8uWOi-XhjOvcMEU5g8dWDISI29ICahVEWq_aoSJ0HaoOPtV3vZJcuiGkJG8pFQj6Cvh6t-EoFLcWyGF8mZ37-kAgLMuwatgq6D9pSOldDRryLhDM6Mgc0s5X2KVT4lIC10SUw2FTMzV2yS0u3YlZexaC1dpromq-F5qixuLRJmhk9EnDW03tMqcr6SFU470e_xRDvpEsftXkGV1PwE4m7y6Vip5M" alt="Windows" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000 grayscale" />
                  <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-[#0A0A0B] to-transparent">
                    <span className="text-[9px] uppercase tracking-[0.3em] font-mono text-brand-primary/80">Lumina Series</span>
                  </div>
                </div>

                <div className="py-16 glass-card rounded-[40px] flex flex-col items-center justify-center border-white/5 bg-white/[0.01]">
                  <div className="flex items-center justify-between w-full max-w-[300px]">
                    <button 
                      onClick={() => updateData({ windowsToReplace: Math.max(0, data.windowsToReplace - 1) })}
                      className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/5 transition-all active:scale-90"
                    >
                      <Icon name="remove" className="w-5 h-5" />
                    </button>
                    <span className="text-7xl font-serif italic font-light text-brand-primary tabular-nums">{data.windowsToReplace}</span>
                    <button 
                      onClick={() => updateData({ windowsToReplace: data.windowsToReplace + 1 })}
                      className="w-16 h-16 rounded-full bg-brand-primary text-brand-on-primary flex items-center justify-center hover:opacity-90 transition-all active:scale-90 shadow-xl shadow-brand-primary/20"
                    >
                      <Icon name="add" className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="mt-10 text-[9px] uppercase tracking-[0.2em] font-mono text-brand-on-surface-variant opacity-30">Unit Count</p>
                </div>

                <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 flex gap-5 items-start">
                  <div className="w-6 h-6 rounded-full border border-brand-primary/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon name="info" className="w-3 h-3 text-brand-primary" />
                  </div>
                  <p className="text-brand-on-surface-variant text-xs leading-relaxed opacity-50 font-light tracking-wide italic font-serif">
                    Стоимость остекления рассчитывается индивидуально в зависимости от выбранного профиля и сложности монтажа.
                  </p>
                </div>
              </div>
            )}

            {currentStep === 'bath_to_shower' && (
              <div className="flex flex-col gap-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Ванная комната 08</span>
                  <h1 className="text-3xl md:text-4xl font-serif italic font-light tracking-tight">Душевая зона?</h1>
                  <p className="text-brand-on-surface-variant mt-3 text-sm opacity-60 tracking-wide leading-relaxed">Модернизация пространства ванной комнаты</p>
                </div>

                <div className="grid grid-cols-1 gap-8">
                  <button
                    onClick={() => updateData({ convertBathToShower: true })}
                    className={`glass-card rounded-[32px] overflow-hidden flex flex-col transition-all duration-700 text-left active:scale-[0.98] border-white/5 ${data.convertBathToShower ? 'border-brand-primary ring-1 ring-brand-primary bg-brand-primary/[0.03]' : ''}`}
                  >
                    <div className="aspect-[21/9] w-full overflow-hidden bg-[#0A0A0B]">
                      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8FDUt1gQgsCiUxQMIPfX7FrT-y44KLFj71cRR9CAEZkuHLC6t5PmPz4RAvT42pO1gijUmDlhbXi0Q5U_Uot1sQzgT5EZz1pd5T8xKLk1TjVJnmd2EL_9F2Rkolycy6aEJ41ylH0ZEMgcFVcYKG3pTY_21dupe4pdG8scEIT1LviGveQjECexYLljHVOSraGwzeb8vmBsaJKq5RGLV7Qr3djftH_E9vzWUA5k2sZHvmMMZ2MEHU06bXdZA370drnBfCNTtHjpwnv4" alt="Shower" className={`w-full h-full object-cover transition-all duration-1000 ${data.convertBathToShower ? 'grayscale-0 opacity-80' : 'grayscale opacity-20'}`} />
                    </div>
                    <div className="p-8 flex justify-between items-center bg-gradient-to-r from-white/[0.02] to-transparent">
                      <div>
                        <span className={`text-xl font-serif italic transition-colors ${data.convertBathToShower ? 'text-brand-primary' : 'text-white/60'}`}>Да, душевая кабина</span>
                        <span className="text-[10px] uppercase tracking-widest font-mono text-brand-on-surface-variant opacity-40 mt-1 block">Space Optimization</span>
                      </div>
                      {data.convertBathToShower && <div className="w-2 h-2 rounded-full bg-brand-primary" />}
                    </div>
                  </button>

                  <button
                    onClick={() => updateData({ convertBathToShower: false })}
                    className={`glass-card rounded-[32px] overflow-hidden flex flex-col transition-all duration-700 text-left active:scale-[0.98] border-white/5 ${!data.convertBathToShower ? 'border-brand-primary ring-1 ring-brand-primary bg-brand-primary/[0.03]' : ''}`}
                  >
                    <div className="aspect-[21/9] w-full overflow-hidden bg-[#0A0A0B]">
                      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCokh9GW8VOoOwzuxeTd_IDCUztcU5E7_qjxxd-UeVWITzkJzMdd3Q6RBmX8lU-3GR-JoXvz9bCk_y2TwkwUnT9ReJx4icqSxm_rCBUOMghtX3TgIM1QvCVCgh9Ew1xu8lxjJMhlFnIpme_jIPP1NCPxJjRC9XJSIWxm0PpQI_anIFoJB4b4i4CdbBk78XaUrfKqelXrLy1QFS5rbD4LK4JF4vSyu5aHh0pbVDYB6U-XTa-0yHNcX2Cl-3JgnSZPnJ8BRFXDEQNH9g" alt="Bathtub" className={`w-full h-full object-cover transition-all duration-1000 ${!data.convertBathToShower ? 'grayscale-0 opacity-80' : 'grayscale opacity-20'}`} />
                    </div>
                    <div className="p-8 flex justify-between items-center bg-gradient-to-r from-white/[0.02] to-transparent">
                      <div>
                        <span className={`text-xl font-serif italic transition-colors ${!data.convertBathToShower ? 'text-brand-primary' : 'text-white/60'}`}>Нет, оставить ванну</span>
                        <span className="text-[10px] uppercase tracking-widest font-mono text-brand-on-surface-variant opacity-40 mt-1 block">Classic Silhouette</span>
                      </div>
                      {!data.convertBathToShower && <div className="w-2 h-2 rounded-full bg-brand-primary" />}
                    </div>
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'result' && (
              <div className="flex flex-col gap-12">
                <section className="glass-card rounded-[40px] p-12 text-center space-y-8 relative overflow-hidden group border-white/5 bg-gradient-to-br from-brand-surface-bright/50 to-brand-surface">
                  <div className="absolute inset-0 bg-brand-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                  <div className="space-y-6 relative z-10">
                    <span className="px-5 py-1.5 border border-brand-primary/30 text-brand-primary text-[10px] tracking-[0.3em] uppercase font-bold rounded-full bg-brand-primary/5">Estimated Investment</span>
                    <h2 className="text-4xl md:text-6xl font-serif italic font-light tracking-tight text-white leading-tight">
                      {Math.floor(cost.min / 1000000)}M - {Math.floor(cost.max / 1000000)}M <span className="text-2xl font-sans not-italic text-brand-primary/60">UZS</span>
                    </h2>
                    <p className="text-brand-on-surface-variant max-w-[320px] mx-auto text-xs leading-relaxed opacity-50 tracking-widest uppercase">
                      Final appraisal pending site audit
                    </p>
                  </div>
                </section>

                <section className="space-y-8">
                  <h3 className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 px-4">Budget Allocation</h3>
                  <div className="glass-card rounded-3xl p-10 space-y-10 border-white/5 bg-white/[0.01]">
                    <div className="space-y-8">
                      {[
                        { label: 'Craftsmanship', val: '60%', color: 'var(--color-brand-primary)' },
                        { label: 'Prime Materials', val: '30%', color: 'rgba(255, 255, 255, 0.4)' },
                        { label: 'Curation Fees', val: '10%', color: 'rgba(255, 255, 255, 0.1)' }
                      ].map((item, i) => (
                        <div key={i} className="space-y-3">
                          <div className="flex justify-between items-end">
                            <span className="text-xs uppercase tracking-widest opacity-60">{item.label}</span>
                            <span className="font-serif italic text-lg text-white">{item.val}</span>
                          </div>
                          <div className="h-[1px] w-full bg-white/5 relative overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: item.val }}
                              transition={{ duration: 1.5, delay: i * 0.2, ease: "circOut" }}
                              className="h-full absolute top-0 left-0"
                              style={{ backgroundColor: item.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <section className="space-y-8 pb-16">
                   <h3 className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 px-4">Project Scope</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                     {[
                       { label: 'Surface Area', value: `${data.area} m²`, icon: 'square_foot' },
                       { label: 'Typology', value: OBJECT_TYPES.find(t => t.id === data.objectType)?.title || '', icon: 'apartment' },
                       { label: 'Aesthetic', value: 'Contemporary', icon: 'format_paint' },
                       { label: 'Class', value: 'Private Reserve', icon: 'star' }
                     ].map((p, i) => (
                       <div key={i} className="glass-card rounded-2xl p-8 flex items-center gap-6 bg-white/[0.01] border-white/5 transition-all hover:bg-white/[0.03]">
                         <div className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center text-brand-primary/60">
                           <Icon name={p.icon} className="w-5 h-5" />
                         </div>
                         <div>
                           <p className="text-[9px] uppercase font-mono tracking-[0.2em] text-white/30 mb-1">{p.label}</p>
                           <p className="text-lg font-serif italic text-white">{p.value}</p>
                         </div>
                       </div>
                     ))}
                   </div>
                </section>

                <div className="p-10 rounded-3xl border border-brand-primary/20 bg-brand-primary/[0.03] flex flex-col items-center text-center gap-6">
                  <div className="w-12 h-12 rounded-full border border-brand-primary/40 flex items-center justify-center">
                    <Icon name="info" className="w-5 h-5 text-brand-primary" />
                  </div>
                  <p className="text-brand-on-surface-variant leading-relaxed opacity-70 text-sm italic font-serif max-w-sm">
                    Наш эксперт проведет детальный аудит пространства для формирования финальной спецификации. Процедура замера бесплатна.
                  </p>
                </div>
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Navigation Footer */}
      {currentStep !== 'splash' && (
        <footer className="fixed bottom-0 w-full px-8 pb-10 pt-6 bg-brand-surface/90 backdrop-blur-2xl border-t border-brand-outline flex justify-center z-50">
          <button 
            onClick={next}
            className="flex items-center justify-center w-full max-w-xl h-14 bg-brand-primary text-brand-on-primary rounded-full font-bold text-xs uppercase tracking-[0.2em] active:scale-[0.98] transition-all hover:opacity-90 gap-3 shadow-2xl shadow-brand-primary/20"
          >
            {currentStep === 'result' ? 'Оставить заявку' : 'Следующий шаг'}
            <Icon name="arrow_forward" className="w-4 h-4" />
          </button>
        </footer>
      )}

      {/* Lead Capture Modal */}
      <AnimatePresence>
        {isLeadModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLeadModalOpen(false)}
              className="absolute inset-0 bg-[#0A0A0B]/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              className="relative w-full max-w-md glass-card rounded-[32px] p-8 border-white/10 bg-[#141417] shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl rounded-full" />
              
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-primary/60 mb-2 block">Final Phase</span>
                  <h2 className="text-2xl font-serif italic font-light tracking-tight text-white leading-tight">Контактные данные</h2>
                </div>
                <button 
                  onClick={() => setIsLeadModalOpen(false)}
                  className="p-2 rounded-full border border-white/5 hover:bg-white/5 transition-colors"
                >
                  <Icon name="close" className="w-4 h-4 opacity-40" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-mono text-white/30 ml-1">First Name</label>
                  <input 
                    type="text"
                    placeholder="Имя"
                    value={leadForm.firstName}
                    onChange={(e) => setLeadForm(f => ({ ...f, firstName: e.target.value }))}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-primary/50 transition-colors font-serif italic text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-mono text-white/30 ml-1">Last Name</label>
                  <input 
                    type="text"
                    placeholder="Фамилия"
                    value={leadForm.lastName}
                    onChange={(e) => setLeadForm(f => ({ ...f, lastName: e.target.value }))}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-primary/50 transition-colors font-serif italic text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-mono text-white/30 ml-1">Phone Number</label>
                  <input 
                    type="tel"
                    placeholder="+998"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-primary/50 transition-colors font-serif italic text-lg"
                  />
                </div>
              </div>

              <button 
                onClick={resetApp}
                className="w-full mt-10 h-14 bg-brand-primary text-brand-on-primary rounded-full font-bold text-xs uppercase tracking-[0.2em] active:scale-[0.98] transition-all hover:opacity-90 shadow-xl shadow-brand-primary/20"
              >
                Подтвердить
              </button>

              <p className="mt-6 text-center text-[9px] text-white/20 uppercase tracking-[0.1em] px-4">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности AETERNA
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
