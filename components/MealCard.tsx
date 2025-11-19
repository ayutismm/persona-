import React from 'react';
import { motion, Variants } from 'framer-motion';
import { MealItems, MealType } from '../types';
import { Coffee, Sun, Moon, Sunset, Utensils, Sparkles } from 'lucide-react';

interface MealCardProps {
  id?: string;
  type: MealType;
  items: MealItems;
  isCurrent: boolean;
  index: number;
}

const getMealIcon = (type: MealType) => {
  switch (type) {
    case MealType.Breakfast: return <Sun className="w-5 h-5 text-amber-200 drop-shadow-[0_0_8px_rgba(253,230,138,0.8)]" />;
    case MealType.Lunch: return <Utensils className="w-5 h-5 text-orange-200 drop-shadow-[0_0_8px_rgba(253,186,116,0.8)]" />;
    case MealType.Snacks: return <Coffee className="w-5 h-5 text-pink-200 drop-shadow-[0_0_8px_rgba(249,168,212,0.8)]" />;
    case MealType.Dinner: return <Moon className="w-5 h-5 text-indigo-200 drop-shadow-[0_0_8px_rgba(199,210,254,0.8)]" />;
  }
};

// Returns a subtle gradient for the glass tint
const getGlassTint = (type: MealType) => {
  switch (type) {
    case MealType.Breakfast: return 'from-amber-500/10 to-yellow-500/5';
    case MealType.Lunch: return 'from-orange-500/10 to-red-500/5';
    case MealType.Snacks: return 'from-pink-500/10 to-rose-500/5';
    case MealType.Dinner: return 'from-indigo-500/10 to-violet-500/5';
  }
};

const getAccentColor = (type: MealType) => {
   switch (type) {
    case MealType.Breakfast: return 'bg-amber-400/80 shadow-[0_0_15px_rgba(251,191,36,0.5)]';
    case MealType.Lunch: return 'bg-orange-400/80 shadow-[0_0_15px_rgba(251,146,60,0.5)]';
    case MealType.Snacks: return 'bg-pink-400/80 shadow-[0_0_15px_rgba(244,114,182,0.5)]';
    case MealType.Dinner: return 'bg-indigo-400/80 shadow-[0_0_15px_rgba(129,140,248,0.5)]';
  }
}

export const MealCard: React.FC<MealCardProps> = ({ id, type, items, isCurrent, index }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.6,
        delay: index * 0.1,
        type: "spring",
        bounce: 0.3
      }
    }
  };

  const listVariants: Variants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.4 + (i * 0.05), duration: 0.3 }
    })
  };

  return (
    <motion.div
      id={id}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`group relative overflow-hidden rounded-[2rem] backdrop-blur-2xl transition-all duration-500 ${
        isCurrent 
          ? 'border border-purple-400/30 shadow-[0_0_50px_-12px_rgba(168,85,247,0.3)]' 
          : 'border border-white/10 hover:border-white/20 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)]'
      }`}
    >
      {/* Glass Background & Tint */}
      <div className="absolute inset-0 bg-[#0f0c29]/40" />
      <div className={`absolute inset-0 bg-gradient-to-br ${getGlassTint(type)} opacity-100`} />
      
      {/* Reflective Shine Overlay */}
      <div className="absolute inset-0 opacity-20 bg-gradient-to-b from-white/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-white/10 transition-colors duration-700" />

      {/* Status Badge - Floating Pill */}
      {isCurrent && (
        <div className="absolute top-5 right-5 z-20">
          <div className="relative">
            <div className="absolute inset-0 bg-purple-400 blur-lg opacity-40 animate-pulse" />
            <span className="relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/30 border border-purple-500/50 text-purple-200 shadow-inner backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              Now Serving
            </span>
          </div>
        </div>
      )}

      <div className="relative z-10 p-6 md:p-7">
        <div className="flex items-center gap-4 mb-6">
          <div className={`p-3 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 shadow-inner`}>
            {getMealIcon(type)}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 tracking-tight">
              {type}
            </h3>
            {items.main[0] && (
               <p className="text-xs text-white/40 font-medium uppercase tracking-widest truncate max-w-[200px]">
                  {items.main[0].split(' ')[0]} & more
               </p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {/* Main Items */}
          <div className="space-y-3">
            {items.main.map((item, i) => (
              <motion.div
                key={`main-${i}`}
                custom={i}
                variants={listVariants}
                className="flex items-start gap-3 group/item"
              >
                <div className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300 group-hover/item:scale-150 ${getAccentColor(type)}`} />
                <span className="text-lg text-white/90 font-light leading-relaxed group-hover/item:text-white transition-colors">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Extras Section with Glassy Separator */}
          {(items.extras.length > 0 || items.beverage.length > 0) && (
            <div className="relative py-2">
               <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-white/5"></div>
               </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {items.extras.length > 0 && (
                <div className="bg-black/10 rounded-2xl p-4 border border-white/5 backdrop-blur-sm">
                  <h4 className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-3 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Sides
                  </h4>
                  <ul className="space-y-2">
                    {items.extras.map((extra, i) => (
                      <li key={i} className="text-sm text-white/70 flex items-start gap-2 leading-snug">
                         <span className="text-white/20">•</span>
                         {extra}
                      </li>
                    ))}
                  </ul>
                </div>
             )}
             
             {items.beverage.length > 0 && (
                <div className="bg-black/10 rounded-2xl p-4 border border-white/5 backdrop-blur-sm">
                   <h4 className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-3 flex items-center gap-1">
                     <Coffee className="w-3 h-3" /> Drinks
                   </h4>
                   <div className="flex flex-wrap gap-2">
                     {items.beverage.map((bev, i) => (
                       <span key={i} className="inline-flex px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80 hover:bg-white/10 hover:border-white/20 transition-all">
                         {bev}
                       </span>
                     ))}
                   </div>
                </div>
             )}
          </div>
        </div>
      </div>
      
      {/* Decorative Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </motion.div>
  );
};