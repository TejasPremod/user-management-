import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-100 bg-rose-50/50 p-8 text-center dark:border-rose-950/30 dark:bg-rose-950/10 max-w-md mx-auto my-12 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-450">
        <AlertCircle className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-rose-900 dark:text-rose-200">
        Failed to load users
      </h3>
      <p className="mt-2 text-sm text-rose-700/80 dark:text-rose-300/80">
        {message || 'An error occurred while fetching user data.'}
      </p>
      <button
        onClick={onRetry}
        className="mt-6 inline-flex items-center justify-center space-x-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-rose-500/20 transition-all duration-300 hover:bg-rose-500 hover:shadow-rose-500/30 focus:outline-none focus:ring-2 focus:ring-rose-500/50 active:scale-95"
      >
        <RefreshCw className="h-4 w-4" />
        <span>Try Again</span>
      </button>
    </div>
  );
};
