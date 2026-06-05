import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useUsers } from '../context/UserContext';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { SearchBar } from '../components/dashboard/SearchBar';
import { FilterSort } from '../components/dashboard/FilterSort';
import { ViewToggle } from '../components/dashboard/ViewToggle';
import { UserGrid } from '../components/dashboard/UserGrid';
import { UserTable } from '../components/dashboard/UserTable';
import { SkeletonGrid } from '../components/common/SkeletonCard';
import { SkeletonTable } from '../components/common/SkeletonTable';
import { ErrorState } from '../components/common/ErrorState';
import { UserX, RefreshCw } from 'lucide-react';

type ViewMode = 'grid' | 'table';

export const Dashboard: React.FC = () => {
  const { users, loading, error, loadUsers } = useUsers();

  // Local dashboard UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('');
  const [sortField, setSortField] = useState<'name' | 'username' | 'email'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  // Persist view mode in localStorage for premium UX
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const saved = localStorage.getItem('viewMode') as ViewMode | null;
    return saved || 'grid';
  });

  // Load users on mount
  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  // Sync viewMode changes to localStorage
  const handleViewModeChange = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    localStorage.setItem('viewMode', mode);
  }, []);

  // Compute unique cities and companies for filters
  const { cities, companies } = useMemo(() => {
    if (users.length === 0) return { cities: [], companies: [] };
    
    const uniqueCities = Array.from(new Set(users.map((u) => u.address.city))).sort();
    const uniqueCompanies = Array.from(new Set(users.map((u) => u.company.name))).sort();
    
    return { cities: uniqueCities, companies: uniqueCompanies };
  }, [users]);

  // Handle Search Input (debounced triggers this)
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  // Handle Filter & Sort Resets
  const handleResetFilters = useCallback(() => {
    setSelectedCity('');
    setSelectedCompany('');
    setSortField('name');
    setSortOrder('asc');
    setSearchQuery('');
  }, []);

  // Computation Pipeline: Filter & Sort (Memoized)
  const processedUsers = useMemo(() => {
    if (users.length === 0) return [];

    let result = [...users];

    // 1. Text Search: Case insensitive matching name, username, or email
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.username.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );
    }

    // 2. City Filter
    if (selectedCity) {
      result = result.filter((user) => user.address.city === selectedCity);
    }

    // 3. Company Filter
    if (selectedCompany) {
      result = result.filter((user) => user.company.name === selectedCompany);
    }

    // 4. Sorting
    result.sort((a, b) => {
      let valA = a[sortField].toLowerCase();
      let valB = b[sortField].toLowerCase();

      if (sortOrder === 'asc') {
        return valA.localeCompare(valB);
      } else {
        return valB.localeCompare(valA);
      }
    });

    return result;
  }, [users, searchQuery, selectedCity, selectedCompany, sortField, sortOrder]);

  const toggleSortOrder = useCallback(() => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 page-enter">
        {/* Top bar with search and view toggler */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              User Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Manage accounts, view contact directories, and analyze company details.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <SearchBar onSearch={handleSearch} initialValue={searchQuery} />
            <ViewToggle mode={viewMode} onChange={handleViewModeChange} />
          </div>
        </div>

        {/* Filters and Sorting control panel */}
        {!error && users.length > 0 && (
          <div className="mb-8">
            <FilterSort
              cities={cities}
              companies={companies}
              selectedCity={selectedCity}
              selectedCompany={selectedCompany}
              sortField={sortField}
              sortOrder={sortOrder}
              onCityChange={setSelectedCity}
              onCompanyChange={setSelectedCompany}
              onSortFieldChange={setSortField}
              onSortOrderToggle={toggleSortOrder}
              onReset={handleResetFilters}
            />
          </div>
        )}

        {/* Content States: Loading, Error, Empty, List */}
        {loading ? (
          <div>
            {viewMode === 'grid' ? <SkeletonGrid /> : <SkeletonTable />}
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={() => loadUsers(true)} />
        ) : processedUsers.length === 0 ? (
          /* Visual empty state card */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-16 px-4 text-center dark:border-slate-805 dark:bg-slate-900/40 max-w-lg mx-auto shadow-sm animate-fade-in">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400 dark:bg-slate-850 dark:text-slate-500">
              <UserX className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">No Users Found</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              We couldn't find any users matching your criteria. Try adjusting your search keyword or clearing the filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 inline-flex items-center space-x-2 rounded-xl bg-violet-600 px-4.5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition-all duration-300 hover:bg-violet-500 hover:shadow-violet-500/30 focus:outline-none focus:ring-2 focus:ring-violet-500/50 active:scale-95"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Reset all filters</span>
            </button>
          </div>
        ) : (
          <div className="animate-fade-in">
            {viewMode === 'grid' ? (
              <UserGrid users={processedUsers} />
            ) : (
              <UserTable users={processedUsers} />
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
