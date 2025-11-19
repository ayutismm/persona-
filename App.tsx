import React, { useState, useEffect } from 'react';
import { getCurrentDayIndex, getCurrentMealType } from './utils/timeUtils';
import { WEEKLY_MENU } from './constants';
import { DaySelector } from './components/DaySelector';
import { MealCard } from './components/MealCard';
import { MealType } from './types';
import { UtensilsCrossed, Clock, MapPin, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  // Lazy initialize state so the correct day/meal is set before first render
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() => getCurrentDayIndex());
  const [currentMeal, setCurrentMeal] = useState<MealType>(() => getCurrentMealType());
  const [isAutoSelected, setIsAutoSelected] = useState(true);

  // Update current meal periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMeal(getCurrentMealType());
      if (isAutoSelected) {
         const todayIndex = getCurrentDayIndex();
         if (todayIndex !== selectedDayIndex) {
           setSelectedDayIndex(todayIndex);
         }
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [isAutoSelected, selectedDayIndex]);

  // Auto-scroll to current meal on mount
  useEffect(() => {
    // Wait for enter animations to start and DOM to settle
    const timer = setTimeout(() => {
      if (isAutoSelected && selectedDayIndex === getCurrentDayIndex()) {
        const mealType = getCurrentMealType();
        const element = document.getElementById(`meal-${mealType}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }, 800);

    return () => clearTimeout(timer);
  }, []); // Run once on mount

  const handleDaySelect = (index: number) => {
    setSelectedDayIndex(index);
    setIsAutoSelected(false);
  };

  const menuForDay = WEEKLY_MENU[selectedDayIndex];
  const isToday = selectedDayIndex === getCurrentDayIndex();

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-purple-500/30 overflow-hidden font-['Outfit']">
      
      {/* Liquid Background Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Blob 1 - Purple */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-700/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
        
        {/* Blob 2 - Indigo */}
        <div className="absolute top-[20%] right-[-20%] w-[500px] h-[500px] bg-indigo-700/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
        
        {/* Blob 3 - Fuchsia */}
        <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-fuchsia-800/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000" />
        
        {/* Noise Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
        }} />
      </div>

      {/* Header Content */}
      <header className="relative z-20 pt-10 pb-6 px-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-purple-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
            <div className="relative p-4 bg-white/5 rounded-full border border-white/10 backdrop-blur-md shadow-2xl ring-1 ring-white/10">
              <UtensilsCrossed className="w-8 h-8 text-purple-200" />
            </div>
          </div>
          
          <div className="space-y-1">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white via-purple-100 to-white/50 drop-shadow-sm tracking-tight">
              Mess Menu
            </h1>
            <div className="flex items-center justify-center gap-3 text-white/40 text-sm font-medium">
               <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> IIIT Kota</span>
               <span className="w-1 h-1 rounded-full bg-white/20" />
               <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Weekly</span>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Tab Navigation */}
      <DaySelector selectedDayIndex={selectedDayIndex} onSelectDay={handleDaySelect} />

      {/* Main Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 pb-24 mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDayIndex}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="space-y-8"
          >
             <div className="flex items-end justify-between px-2">
                <div>
                  <h2 className="text-3xl font-bold text-white drop-shadow-md">{menuForDay.day}</h2>
                  <p className="text-purple-200/50 text-sm font-light tracking-wide mt-1">Today's Culinary Lineup</p>
                </div>
                {isToday && (
                   <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 backdrop-blur-sm shadow-lg shadow-green-900/10">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                      <span className="text-xs font-bold text-green-300 uppercase tracking-wider">Current Day</span>
                   </div>
                )}
             </div>

             <div className="grid gap-6">
                {[MealType.Breakfast, MealType.Lunch, MealType.Snacks, MealType.Dinner].map((type, idx) => (
                  <MealCard 
                    key={type} 
                    id={`meal-${type}`}
                    type={type} 
                    items={menuForDay[type]} 
                    isCurrent={isToday && currentMeal === type}
                    index={idx}
                  />
                ))}
             </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-10 text-center">
        <div className="inline-flex flex-col items-center gap-3 px-6 py-4 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md mx-4">
          <Info className="w-4 h-4 text-white/30" />
          <div className="text-white/30 text-xs space-y-1">
            <p>© {new Date().getFullYear()} IIIT Kota Student Mess Committee</p>
            <p className="opacity-50">Menu subject to availability of ingredients.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;