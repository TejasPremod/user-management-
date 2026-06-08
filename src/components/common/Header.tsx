import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Users } from 'lucide-react';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/20">
            <Users className="h-5.5 w-5.5" />
          </div>
          <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-xl font-bold tracking-tight text-transparent dark:from-violet-400 dark:to-fuchsia-400">
            UserHub
          </span>
        </div>
        
        <button
          onClick={toggleTheme}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 shadow-sm transition-all duration-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          aria-label="Toggle Theme"
        >
          <div className="transition-transform duration-500 rotate-0 dark:rotate-[360deg]">
            {theme === 'light' ? (
              <Moon className="h-5 w-5 transition-all text-slate-700" />
            ) : (
              <Sun className="h-5 w-5 transition-all text-amber-400" />
            )}
          </div>
        </button>
      </div>
    </header>
  );
};
