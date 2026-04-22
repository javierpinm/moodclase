'use client';

import { useState, useEffect, useCallback } from 'react';
import { MoodEntry } from '@/lib/types';

const STORAGE_KEY = 'moodclase_entries';

export function useMoods() {
  const [entries, setEntries] = useState<Record<string, MoodEntry>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEntries(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse stored moods', e);
      }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, []);

  // Save to local storage whenever entries change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    }
  }, [entries, isLoaded]);

  const saveEntry = useCallback((entry: MoodEntry) => {
    setEntries((prev) => ({
      ...prev,
      [entry.date]: entry,
    }));
  }, []);

  const getEntryByDate = useCallback(
    (date: string) => {
      return entries[date] || null;
    },
    [entries]
  );

  return {
    entries,
    saveEntry,
    getEntryByDate,
    isLoaded,
  };
}
