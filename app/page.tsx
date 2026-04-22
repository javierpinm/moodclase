'use client';

import { useState, useEffect } from 'react';
import { Sidebar, TopNav, BottomNav } from '@/components/navigation';
import { Calendar } from '@/components/calendar';
import { MoodForm } from '@/components/mood-form';
import { QuoteCard } from '@/components/quote-card';
import { useMoods } from '@/hooks/use-moods';
import { Calendar as CalendarIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { MOOD_BG_COLORS } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function Home() {
  const { entries, saveEntry, getEntryByDate, isLoaded } = useMoods();
  const [selectedDate, setSelectedDate] = useState<string>('');

  useEffect(() => {
    // Set initial selected date to today
    const today = new Date().toISOString().split('T')[0];
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedDate(today);
  }, []);

  if (!isLoaded || !selectedDate) {
    return <div className="min-h-screen flex items-center justify-center text-primary">Cargando tu espacio...</div>;
  }

  const currentMonthName = new Date(selectedDate).toLocaleString('es-ES', { month: 'long', year: 'numeric' });
  const selectedEntry = getEntryByDate(selectedDate);

  // Dynamic background glow color based on the selected day's mood
  const glowColorClass = selectedEntry 
    ? MOOD_BG_COLORS[selectedEntry.mood] 
    : 'bg-primary';

  return (
    <>
      <div className="fixed inset-0 bg-noise opacity-50 z-[-5] pointer-events-none mix-blend-overlay"></div>
      
      {/* Dynamic Background Glow */}
      <div 
        className={cn(
          "fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[150px] opacity-[0.03] transition-colors duration-1000 pointer-events-none -z-10",
          glowColorClass
        )} 
      />
      <div 
        className={cn(
          "fixed bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full blur-[150px] opacity-[0.03] transition-colors duration-1000 pointer-events-none -z-10",
          glowColorClass
        )} 
      />

      <TopNav />
      
      {/* Banner */}
      <section className="flex items-center justify-center gap-4 py-2 px-4 w-full mt-16 bg-surface-container-low hover:bg-surface-container transition-colors duration-300 border-b border-outline-variant/10 relative z-20">
        <span className="text-sm font-medium text-on-surface-variant">Inicia sesión con Google para guardar tu historial</span>
        <button className="text-secondary text-sm font-bold uppercase tracking-wider hover:underline">Conectar</button>
      </section>

      <Sidebar />

      <main className="lg:ml-64 pt-8 px-4 sm:px-6 pb-24 md:pb-12 min-h-screen relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <h1 className="text-5xl sm:text-7xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 leading-tight tracking-tighter drop-shadow-sm">
                Tu Estado
              </h1>
              <p className="text-on-surface-variant text-lg sm:text-xl mt-3 max-w-md font-medium">Cuéntanos, ¿cómo fluye tu energía hoy?</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 bg-surface-container-low/60 backdrop-blur-md p-2 rounded-full px-6 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/5 cursor-default"
            >
              <CalendarIcon className="w-5 h-5 text-secondary" />
              <span className="font-semibold text-on-surface capitalize tracking-wide">{currentMonthName}</span>
            </motion.div>
          </motion.div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Calendar */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="xl:col-span-7"
            >
              <Calendar 
                entries={entries} 
                selectedDate={selectedDate} 
                onSelectDate={setSelectedDate} 
              />
            </motion.div>

            {/* Right Column: Registration Panel & Quote */}
            <div className="xl:col-span-5 flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <MoodForm 
                  key={selectedDate} // Re-mount when date changes to trigger form animations if desired
                  selectedDate={selectedDate}
                  existingEntry={getEntryByDate(selectedDate)}
                  onSave={saveEntry}
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <QuoteCard mood={selectedEntry?.mood} />
              </motion.div>
            </div>

          </div>
        </div>
      </main>

      <BottomNav />
    </>
  );
}
