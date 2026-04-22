'use client';

import Image from 'next/image';
import { Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MoodType, MOOD_BG_COLORS, MOOD_COLORS } from '@/lib/types';
import { MOOD_QUOTES } from '@/lib/quotes';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface QuoteCardProps {
  mood?: MoodType | null;
}

export function QuoteCard({ mood }: QuoteCardProps) {
  const [quote, setQuote] = useState<string>('');

  useEffect(() => {
    const list = mood ? MOOD_QUOTES[mood] : MOOD_QUOTES.neutral;
    setQuote(list[Math.floor(Math.random() * list.length)]);
  }, [mood]);

  const tintClass = mood ? MOOD_BG_COLORS[mood] : 'bg-surface-container';
  const iconColorClass = mood ? MOOD_COLORS[mood] : 'text-primary';

  // Prevent hydration mismatch by not rendering quote until mounted
  if (!quote) return null;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="glass-panel overflow-hidden rounded-[2rem] p-8 relative flex flex-col justify-end min-h-[200px] group shadow-2xl"
    >
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://picsum.photos/seed/nebula/800/400?blur=4" 
          alt="Abstract background"
          fill
          className="object-cover opacity-[0.25] grayscale group-hover:grayscale-[0.5] group-hover:scale-105 transition-all duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest via-surface-container-highest/80 to-transparent z-10" />
        <div className={cn("absolute inset-0 opacity-10 transition-colors duration-1000 mix-blend-color z-10", tintClass)} />
      </div>
      <div className="relative z-20">
        <motion.div
          key={mood || 'neutral'}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.8 }}
          transition={{ type: "spring" }}
        >
          <Quote className={cn("w-8 h-8 mb-4 transition-colors duration-500", iconColorClass)} />
        </motion.div>
        
        <AnimatePresence mode="wait">
          <motion.p
            key={quote}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-xl font-headline font-bold italic leading-snug text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400 group-hover:from-white group-hover:to-gray-200 transition-all duration-500 max-w-[90%]"
          >
            &quot;{quote}&quot;
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
