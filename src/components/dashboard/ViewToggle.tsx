import React from 'react';
import { LayoutGrid, Table } from 'lucide-react';

type ViewMode = 'grid' | 'table';

interface ViewToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export const ViewToggle: React.FC<ViewToggleProps> = ({ mode, onChange }) => {
  return (
    <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/50 p-1 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
      <button
        onClick={() => onChange('grid')}
        className={`flex items-center space-x-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all ${
          mode === 'grid'
            ? 'bg-white text-violet-600 shadow-sm dark:bg-slate-800 dark:text-violet-400'
            : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
        }`}
        aria-label="Grid View"
      >
        <LayoutGrid className="h-4 w-4" />
        <span>Cards</span>
      </button>
      <button
        onClick={() => onChange('table')}
        className={`flex items-center space-x-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all ${
          mode === 'table'
            ? 'bg-white text-violet-600 shadow-sm dark:bg-slate-800 dark:text-violet-400'
            : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
        }`}
        aria-label="Table View"
      >
        <Table className="h-4 w-4" />
        <span>Table</span>
      </button>
    </div>
  );
};
