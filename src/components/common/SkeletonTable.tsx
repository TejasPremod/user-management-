import React from 'react';

export const SkeletonTable: React.FC = () => {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-900">
            <tr>
              {['Name', 'Email', 'Phone', 'Website', 'Company', 'City'].map((col) => (
                <th key={col} className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900 animate-pulse">
            {Array.from({ length: 6 }).map((_, index) => (
              <tr key={index}>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800" />
                    <div className="space-y-1.5 flex-1">
                      <div className="h-3.5 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                      <div className="h-2.5 w-16 rounded bg-slate-200 dark:bg-slate-800" />
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="h-3 w-32 rounded bg-slate-200 dark:bg-slate-800" />
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="h-3 w-20 rounded bg-slate-200 dark:bg-slate-800" />
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="h-3.5 w-16 rounded bg-slate-200 dark:bg-slate-800" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
