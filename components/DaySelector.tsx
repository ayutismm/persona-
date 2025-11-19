import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WEEKLY_MENU } from '../constants';

interface DaySelectorProps {
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
}

export const DaySelector: React.FC<DaySelectorProps> = ({ selectedDayIndex, onSelectDay }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to selected item
  useEffect(() => {
    if (scrollContainerRef.current) {
      const selectedEl = scrollContainerRef.current.children[selectedDayIndex] as HTMLElement;
      if (selectedEl) {
        const containerWidth = scrollContainerRef.current.offsetWidth;
        const itemLeft = selectedEl.offsetLeft;
        const itemWidth = selectedEl.offsetWidth;
        
        scrollContainerRef.current.scrollTo({
            left: itemLeft - containerWidth / 2 + itemWidth / 2,
            behavior: 'smooth'
        });
      }
    }
  }, [selectedDayIndex]);

  return (
    <div className="sticky top-0 z-30 py-4 transition-all duration-300">
      <div className="absolute inset-0 bg-[#0a0a0a]/60 backdrop-blur-xl border-b border-white/5 shadow-lg" />
      
      <div 
        ref={scrollContainerRef}
        className="relative flex items-center gap-2 overflow-x-auto no-scrollbar px-6 py-1 max-w-4xl mx-auto mask-gradient"
      >
        {WEEKLY_MENU.map((menu, index) => {
          const isSelected = selectedDayIndex === index;
          return (
            <button
              key={menu.day}
              onClick={() => onSelectDay(index)}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-500 whitespace-nowrap flex-shrink-0 group isolate ${
                isSelected ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600/80 to-indigo-600/80 rounded-full backdrop-blur-md"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                  {/* Inner Glow/Reflection for liquid effect */}
                  <div className="absolute inset-0 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]" />
                  <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent rounded-b-full" />
                </motion.div>
              )}
              
              {/* Hover effect for non-selected */}
              {!isSelected && (
                <div className="absolute inset-0 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 border border-white/5" />
              )}

              <span className={`relative z-10 tracking-wide ${isSelected ? 'drop-shadow-sm font-semibold' : ''}`}>
                {menu.day}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};