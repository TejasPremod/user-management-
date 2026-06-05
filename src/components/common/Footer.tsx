import React from 'react';
import { Code, Briefcase, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200 bg-white py-6 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {new Date().getFullYear()} UserHub. All rights reserved. Created for Assessment.
        </p>
        <div className="flex space-x-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-655 dark:hover:text-slate-300 transition-colors"
            title="GitHub (Code)"
          >
            <Code className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-655 dark:hover:text-slate-300 transition-colors"
            title="LinkedIn (Professional)"
          >
            <Briefcase className="h-5 w-5" />
          </a>
          <a
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-655 dark:hover:text-slate-300 transition-colors"
            title="Website"
          >
            <Globe className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
