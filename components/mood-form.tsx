'use client';

import { useState, useEffect } from 'react';
import { MoodEntry, MoodType, EnergyLevel, MOOD_EMOJIS, MOOD_COLORS } from '@/lib/types';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';

interface MoodFormProps {
  selectedDate: string;
  existingEntry: MoodEntry | null;
  onSave: (entry: MoodEntry) => void;
}

export function MoodForm({ selectedDate, existingEntry, onSave }: MoodFormProps) {
  const [mood, setMood] = useState<MoodType | null>(existingEntry?.mood || null);
  const [energy, setEnergy] = useState<EnergyLevel | null>(existingEntry?.energy || null);
  const [word, setWord] = useState(existingEntry?.word || '');
  const [note, setNote] = useState(existingEntry?.note || '');
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!mood || !energy) return; // Basic validation
    
    setIsSaving(true);

    const newEntry: MoodEntry = {
      id: existingEntry?.id || crypto.randomUUID(),
      date: selectedDate,
      mood,
      energy,
      word,
      note,
      timestamp: Date.now(),
    };

    // Simulate slight delay for nice animation feel
    setTimeout(() => {
      onSave(newEntry);
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }, 600);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const userTimezoneOffset = date.getTimezoneOffset() * 60000;
    const adjustedDate = new Date(date.getTime() + userTimezoneOffset);
    
    return adjustedDate.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  const containerVars = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.4, 
        staggerChildren: 0.1
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVars}
      initial="hidden"
      animate="visible"
      className="bg-surface-container rounded-[2rem] p-6 sm:p-8 shadow-2xl border border-outline-variant/10 relative overflow-hidden"
    >
      <div className="mb-8">
        <h3 className="text-2xl font-headline font-bold mb-2 text-on-surface">Registro Diario</h3>
        <p className="text-on-surface-variant text-sm capitalize">
          {isToday ? 'Hoy es ' : ''}{formatDate(selectedDate)}
        </p>
      </div>

      {/* Mood Selector */}
      <motion.div variants={itemVars} className="mb-10">
        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-6">
          ¿Cómo te sientes?
        </label>
        <div className="flex justify-between items-center sm:px-2">
          {(Object.entries(MOOD_EMOJIS) as [MoodType, string][]).map(([type, emoji]) => {
            const isSelected = mood === type;
            return (
              <motion.button
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.9 }}
                key={type}
                onClick={() => setMood(type)}
                className="flex flex-col items-center gap-3 group outline-none relative"
              >
                {isSelected && (
                  <motion.div 
                    layoutId="mood-glow"
                    className={cn(
                      "absolute inset-0 rounded-full blur-xl opacity-50",
                      `bg-${type === 'increible' ? 'secondary' : type === 'bien' ? 'primary' : type === 'normal' ? 'tertiary' : type === 'mal' ? 'error-dim' : 'error'}`
                    )}
                  />
                )}
                <div
                  className={cn(
                    "w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-2xl sm:text-3xl transition-all duration-300 relative z-10",
                    isSelected
                      ? `bg-${type === 'increible' ? 'secondary' : type === 'bien' ? 'primary' : type === 'normal' ? 'tertiary' : type === 'mal' ? 'error-dim' : 'error'}/20 ring-4 ring-${type === 'increible' ? 'secondary' : type === 'bien' ? 'primary' : type === 'normal' ? 'tertiary' : type === 'mal' ? 'error-dim' : 'error'}/40`
                      : "bg-surface-container-highest group-hover:bg-surface-variant/80 border border-outline-variant/10"
                  )}
                >
                  <motion.span
                    initial={false}
                    animate={{ scale: isSelected ? 1.2 : 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    {emoji}
                  </motion.span>
                </div>
                <span
                  className={cn(
                    "text-[9px] sm:text-[10px] font-bold uppercase transition-opacity absolute -bottom-6 w-max whitespace-nowrap",
                    isSelected ? MOOD_COLORS[type] : "text-on-surface-variant opacity-0 group-hover:opacity-100"
                  )}
                >
                  {type}
                </span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Textarea */}
      <motion.div variants={itemVars} className="mb-8 mt-6">
        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">
          ¿Qué ha pasado hoy?
        </label>
        <div className="relative group">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={150}
            className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-primary transition-all duration-300 p-4 rounded-xl text-on-surface resize-none h-32 outline-none group-hover:bg-surface-container-low/80 relative z-10"
            placeholder="Escribe cómo te sientes..."
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container rounded-xl pointer-events-none opacity-50"></div>
        </div>
        <div className="text-right text-[10px] text-on-surface-variant mt-2 font-mono">
          {note.length} / 150
        </div>
      </motion.div>

      {/* Energy and Word Grid */}
      <motion.div variants={itemVars} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div>
          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">
            Nivel de Energía
          </label>
          <div className="flex gap-2">
            {(['baja', 'media', 'alta'] as EnergyLevel[]).map((level) => (
              <motion.button
                whileHover={{ scale: energy !== level ? 1.05 : 1 }}
                whileTap={{ scale: 0.95 }}
                key={level}
                onClick={() => setEnergy(level)}
                className={cn(
                  "flex-1 py-3.5 px-2 rounded-xl text-xs font-bold transition-all duration-300 border capitalize",
                  energy === level
                    ? "bg-primary text-on-primary border-primary shadow-[0_0_15px_rgba(186,158,255,0.3)]"
                    : "bg-surface-container-low text-on-surface-variant border-transparent hover:border-primary/30"
                )}
              >
                {level}
              </motion.button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">
            Una palabra para hoy
          </label>
          <input
            type="text"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            maxLength={30}
            className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-primary transition-all duration-300 p-3.5 rounded-xl text-on-surface outline-none"
            placeholder="Ej: Calma"
          />
        </div>
      </motion.div>

      {/* Submit Button */}
      <motion.div variants={itemVars}>
        <motion.button
          whileHover={!mood || !energy ? {} : { scale: 1.02 }}
          whileTap={!mood || !energy ? {} : { scale: 0.98 }}
          onClick={handleSave}
          disabled={!mood || !energy || isSaving || saved}
          className={cn(
            "w-full py-5 rounded-full font-headline font-bold text-lg transition-all duration-500 relative overflow-hidden group outline-none",
            saved 
              ? "bg-secondary text-surface-container-lowest"
              : !mood || !energy 
                ? "bg-surface-variant text-on-surface-variant cursor-not-allowed"
                : "bg-gradient-to-r from-primary to-primary-dim text-on-primary shadow-[0_0_30px_rgba(186,158,255,0.25)] hover:shadow-[0_0_40px_rgba(186,158,255,0.4)] cursor-pointer"
          )}
        >
          <AnimatePresence mode="wait">
            {isSaving ? (
              <motion.div
                key="saving"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center justify-center gap-2"
              >
                <div className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Guardando...</span>
              </motion.div>
            ) : saved ? (
              <motion.div
                key="saved"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                <Check className="w-6 h-6 stroke-[3]" />
                <span>¡Momento preservado!</span>
              </motion.div>
            ) : (
              <motion.span
                key="default"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="relative z-10"
              >
                {existingEntry ? 'Actualizar este momento' : 'Preservar este momento'}
              </motion.span>
            )}
          </AnimatePresence>
          
          {!saved && mood && energy && (
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
