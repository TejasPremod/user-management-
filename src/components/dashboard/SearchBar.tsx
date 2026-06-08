import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

interface SearchBarProps {
  onSearch: (query: string) => void;
  initialValue: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, initialValue }) => {
  const [localQuery, setLocalQuery] = useState(initialValue);
  const debouncedQuery = useDebounce(localQuery, 350);

  // Sync with initial value changes (e.g. reset)
  useEffect(() => {
    setLocalQuery(initialValue);
  }, [initialValue]);

  // Trigger search on debounce completion
  useEffect(() => {
    onSearch(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  const handleClear = () => {
    setLocalQuery('');
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
        <Search className="h-5 w-5" />
      </div>
      <input
        type="text"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        placeholder="Search by name, username or email..."
        className="block w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm placeholder-slate-400 outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-violet-400 dark:focus:ring-violet-400/10 shadow-sm"
      />
      {localQuery && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          aria-label="Clear Search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};
