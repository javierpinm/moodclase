import { Smile, Calendar, BarChart2, Settings, User, Plus, Database } from 'lucide-react';
import Link from 'next/link';

export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col p-6 h-screen w-64 fixed left-0 top-0 pt-24 z-40 border-r border-white/5 bg-background/40 backdrop-blur-3xl shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
      <div className="mb-12 px-4">
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dim font-bold font-headline text-xl uppercase tracking-tight">MOODCLASE</h2>
        <p className="text-on-surface-variant text-xs mt-1">Tu Diario Etéreo</p>
      </div>
      
      <nav className="flex flex-col gap-2">
        <Link 
          href="#" 
          className="flex items-center gap-4 text-primary bg-surface-container rounded-xl px-4 py-3 hover:text-secondary transition-all duration-300 group"
        >
          <Smile className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium">Sentimiento</span>
        </Link>
        
        <Link 
          href="#" 
          className="flex items-center gap-4 text-on-surface-variant px-4 py-3 hover:bg-surface-container-low rounded-xl hover:text-secondary transition-all duration-300 group"
        >
          <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium">Calendario</span>
        </Link>
        
        <Link 
          href="#" 
          className="flex items-center gap-4 text-on-surface-variant px-4 py-3 hover:bg-surface-container-low rounded-xl hover:text-secondary transition-all duration-300 group"
        >
          <BarChart2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium">Estadísticas</span>
        </Link>
        
        <Link 
          href="#" 
          className="flex items-center gap-4 text-on-surface-variant px-4 py-3 hover:bg-surface-container-low rounded-xl hover:text-secondary transition-all duration-300 group"
        >
          <Settings className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium">Ajustes</span>
        </Link>
      </nav>
    </aside>
  );
}

export function TopNav() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-xl shadow-[0_40px_40px_rgba(186,158,255,0.08)] flex justify-between items-center px-8 py-4">
      <div className="text-2xl font-bold tracking-tight text-primary uppercase font-headline lg:hidden">
        MOODCLASE
      </div>
      <div className="hidden lg:block w-32"></div> {/* Spacer for desktop */}
      
      <nav className="hidden md:flex gap-8 items-center">
        <Link href="#" className="text-primary font-bold hover:text-secondary transition-all duration-300">
          Sentimiento
        </Link>
        <Link href="#" className="text-on-surface-variant hover:text-secondary transition-all duration-300">
          Calendario
        </Link>
        <Link href="#" className="text-on-surface-variant hover:text-secondary transition-all duration-300">
          Estadísticas
        </Link>
      </nav>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-highest/50 border border-white/5 shadow-inner">
          <Database className="w-4 h-4 text-on-surface-variant" />
          <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Modo Local</span>
          <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(105,246,184,0.6)] ml-1"></div>
        </div>
        <button className="text-primary hover:scale-110 transition-transform active:scale-95 p-2 rounded-full hover:bg-primary/10">
          <User className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}

export function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-background/80 backdrop-blur-xl flex justify-around items-center py-4 px-6 z-50 border-t border-outline-variant/10">
      <button className="flex flex-col items-center gap-1 text-primary p-2">
        <Smile className="w-6 h-6" />
      </button>
      <button className="flex flex-col items-center gap-1 text-on-surface-variant p-2 hover:text-secondary transition-colors">
        <Calendar className="w-6 h-6" />
      </button>
      
      <div className="bg-primary p-3 rounded-full -mt-10 shadow-lg shadow-primary/40 hover:scale-105 transition-transform cursor-pointer">
        <Plus className="w-6 h-6 text-on-primary" />
      </div>
      
      <button className="flex flex-col items-center gap-1 text-on-surface-variant p-2 hover:text-secondary transition-colors">
        <BarChart2 className="w-6 h-6" />
      </button>
      <button className="flex flex-col items-center gap-1 text-on-surface-variant p-2 hover:text-secondary transition-colors">
        <Settings className="w-6 h-6" />
      </button>
    </nav>
  );
}
