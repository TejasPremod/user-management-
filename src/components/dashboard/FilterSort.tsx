import React from 'react';
import { ArrowUpDown, SlidersHorizontal, RotateCcw } from 'lucide-react';

interface FilterSortProps {
  cities: string[];
  companies: string[];
  selectedCity: string;
  selectedCompany: string;
  sortField: 'name' | 'username' | 'email';
  sortOrder: 'asc' | 'desc';
  onCityChange: (city: string) => void;
  onCompanyChange: (company: string) => void;
  onSortFieldChange: (field: 'name' | 'username' | 'email') => void;
  onSortOrderToggle: () => void;
  onReset: () => void;
}

export const FilterSort: React.FC<FilterSortProps> = ({
  cities,
  companies,
  selectedCity,
  selectedCompany,
  sortField,
  sortOrder,
  onCityChange,
  onCompanyChange,
  onSortFieldChange,
  onSortOrderToggle,
  onReset,
}) => {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
      <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400">
        <SlidersHorizontal className="h-4.5 w-4.5 text-violet-500" />
        <span className="text-sm font-semibold tracking-wide">Filters & Sorting</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* City Filter */}
        <div className="flex flex-col space-y-1">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-450">Filter by City</label>
          <select
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-200 dark:focus:border-violet-400 dark:focus:ring-violet-400/10"
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Company Filter */}
        <div className="flex flex-col space-y-1">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-450">Filter by Company</label>
          <select
            value={selectedCompany}
            onChange={(e) => onCompanyChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-200 dark:focus:border-violet-400 dark:focus:ring-violet-400/10"
          >
            <option value="">All Companies</option>
            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Field */}
        <div className="flex flex-col space-y-1">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-450">Sort by Field</label>
          <select
            value={sortField}
            onChange={(e) => onSortFieldChange(e.target.value as 'name' | 'username' | 'email')}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-200 dark:focus:border-violet-400 dark:focus:ring-violet-400/10"
          >
            <option value="name">Name</option>
            <option value="username">Username</option>
            <option value="email">Email</option>
          </select>
        </div>

        {/* Sort Order & Reset */}
        <div className="flex items-end gap-2.5">
          <button
            onClick={onSortOrderToggle}
            className="flex flex-1 items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-350 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Toggle Sort Order"
          >
            <ArrowUpDown className={`h-4.5 w-4.5 transition-transform duration-300 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
            <span>{sortOrder === 'asc' ? 'Ascending' : 'Descending'}</span>
          </button>
          
          {(selectedCity || selectedCompany || sortField !== 'name' || sortOrder !== 'asc') && (
            <button
              onClick={onReset}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-all duration-300 hover:bg-slate-200 hover:text-slate-800 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
              title="Reset Filters"
              aria-label="Reset Filters"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
