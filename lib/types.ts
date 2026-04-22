export type MoodType = 'increible' | 'bien' | 'normal' | 'mal' | 'horrible';
export type EnergyLevel = 'baja' | 'media' | 'alta';

export interface MoodEntry {
  id: string;
  date: string; // YYYY-MM-DD format
  mood: MoodType;
  energy: EnergyLevel;
  word: string;
  note: string;
  timestamp: number;
}

export const MOOD_EMOJIS: Record<MoodType, string> = {
  increible: '😄',
  bien: '😊',
  normal: '😐',
  mal: '😞',
  horrible: '😢',
};

export const MOOD_COLORS: Record<MoodType, string> = {
  increible: 'text-secondary',
  bien: 'text-primary',
  normal: 'text-tertiary',
  mal: 'text-error-dim',
  horrible: 'text-error',
};

export const MOOD_BG_COLORS: Record<MoodType, string> = {
  increible: 'bg-secondary',
  bien: 'bg-primary',
  normal: 'bg-tertiary',
  mal: 'bg-error-dim',
  horrible: 'bg-error',
};
