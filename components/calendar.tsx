'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MoodEntry, MOOD_EMOJIS, MOOD_BG_COLORS, MOOD_COLORS } from '@/lib/types';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CalendarProps {
  entries: Record<string, MoodEntry>;
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export function Calendar({ entries, selectedDate, onSelectDate }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [direction, setDirection] = useState(0);

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  // Adjust for Monday start (0 = Sunday, 1 = Monday, etc.)
  const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const monthName = currentMonth.toLocaleString('es-ES', { month: 'long' });
  const year = currentMonth.getFullYear();

  const prevMonth = () => {
    setDirection(-1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setDirection(1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const days = useMemo(() => {
    const d = [];
    for (let i = 0; i < startingDay; i++) {
      d.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      d.push(i);
    }
    // Añadir huecos vacíos al final para asegurar siempre 6 semanas (42 slots) y altura estable
    const totalSlots = 42;
    const remaining = totalSlots - d.length;
    for (let i = 0; i < remaining; i++) {
      d.push(null);
    }
    return d;
  }, [startingDay, daysInMonth]);

  const getDateString = (day: number) => {
    const m = (currentMonth.getMonth() + 1).toString().padStart(2, '0');
    const d = day.toString().padStart(2, '0');
    return `${currentMonth.getFullYear()}-${m}-${d}`;
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };

  return (
    <div className="glass-panel overflow-hidden rounded-[2rem] p-8 relative shadow-2xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32 rounded-full pointer-events-none"></div>
      
      <div className="flex justify-between items-center mb-8 relative z-10">
        <h3 className="text-2xl font-headline font-bold capitalize tracking-tight text-on-surface">
          {monthName} {year}
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={prevMonth}
            className="p-2.5 rounded-full hover:bg-surface-container-high transition-all outline-none focus:ring-2 focus:ring-primary/50 text-on-surface-variant hover:text-on-surface active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={nextMonth}
            className="p-2.5 rounded-full hover:bg-surface-container-high transition-all outline-none focus:ring-2 focus:ring-primary/50 text-on-surface-variant hover:text-on-surface active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative min-h-[350px]">
        <div className="grid grid-cols-7 gap-2 sm:gap-3 mb-2 absolute w-full top-0">
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => (
            <div key={day} className="text-center text-[10px] sm:text-xs font-bold text-on-surface-variant uppercase tracking-widest">
              {day}
            </div>
          ))}
        </div>

        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={`${year}-${currentMonth.getMonth()}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="grid grid-cols-7 gap-2 sm:gap-3 relative z-10 pt-8"
          >
            {days.map((day, index) => {
              if (day === null) {
                return (
                  <div key={`empty-${index}`} className="aspect-square opacity-30 rounded-xl sm:rounded-2xl border border-white/[0.02] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent"></div>
                );
              }

              const dateStr = getDateString(day);
              const entry = entries[dateStr];
              const isSelected = dateStr === selectedDate;
              const isToday = dateStr === new Date().toISOString().split('T')[0];

              return (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={day}
                  onClick={() => onSelectDate(dateStr)}
                  className={cn(
                    "aspect-square rounded-xl sm:rounded-2xl flex flex-col items-center justify-center gap-0.5 sm:gap-1 transition-colors duration-300 relative outline-none",
                    entry 
                      ? cn(MOOD_BG_COLORS[entry.mood].replace('bg-', 'bg-') + '/20', 'border border-transparent') 
                      : "bg-surface-container/50 hover:bg-surface-container-high text-on-surface-variant border border-white/[0.03]",
                    isSelected && entry && `ring-2 ring-offset-4 ring-offset-[#131313] ring-${MOOD_COLORS[entry.mood].replace('text-', '')}`,
                    isSelected && !entry && "ring-2 ring-offset-4 ring-offset-[#131313] ring-primary"
                  )}
                >
                  {isToday && !isSelected && (
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(186,158,255,0.8)] animate-pulse" />
                  )}
                  <span className={cn(
                    "text-[10px] sm:text-xs font-bold",
                    entry ? MOOD_COLORS[entry.mood] : (isSelected ? "text-primary" : "")
                  )}>
                    {day}
                  </span>
                  {entry && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                      className="text-sm sm:text-lg leading-none"
                    >
                      {MOOD_EMOJIS[entry.mood]}
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex flex-wrap justify-between sm:justify-start gap-4 pt-6 border-t border-outline-variant/10">
        <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-secondary/10 border border-secondary/20"><div className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(105,246,184,0.8)]"></div><span className="text-[10px] font-bold text-secondary uppercase tracking-wider">Increíble</span></div>
        <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-primary/10 border border-primary/20"><div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_8px_rgba(186,158,255,0.8)]"></div><span className="text-[10px] font-bold text-primary uppercase tracking-wider">Bien</span></div>
        <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-tertiary/10 border border-tertiary/20"><div className="w-2.5 h-2.5 rounded-full bg-tertiary shadow-[0_0_8px_rgba(255,177,72,0.8)]"></div><span className="text-[10px] font-bold text-tertiary uppercase tracking-wider">Normal</span></div>
        <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-error-dim/10 border border-error-dim/20"><div className="w-2.5 h-2.5 rounded-full bg-error-dim shadow-[0_0_8px_rgba(215,51,87,0.8)]"></div><span className="text-[10px] font-bold text-error-dim uppercase tracking-wider">Mal</span></div>
        <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-error/10 border border-error/20"><div className="w-2.5 h-2.5 rounded-full bg-error shadow-[0_0_8px_rgba(255,110,132,0.8)]"></div><span className="text-[10px] font-bold text-error uppercase tracking-wider">Horrible</span></div>
      </div>
    </div>
  );
}
