import React from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../../types/user';
import { ArrowUpRight, Mail, Globe } from 'lucide-react';

interface UserTableProps {
  users: User[];
}

export const UserTable: React.FC<UserTableProps> = ({ users }) => {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-55/50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400">
            <tr>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
                Name
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
                Email
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
                Phone
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
                Website
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
                Company
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
                City
              </th>
              <th scope="col" className="relative px-6 py-4">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {users.map((user) => {
              const initials = user.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();

              return (
                <tr
                  key={user.id}
                  className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-850/40 group"
                >
                  <td className="whitespace-nowrap px-6 py-4.5">
                    <div className="flex items-center space-x-3.5">
                      {/* Circle Initials */}
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-xs font-bold text-violet-700 dark:from-violet-950/40 dark:to-fuchsia-950/40 dark:text-violet-400">
                        {initials}
                      </div>
                      <div>
                        <Link
                          to={`/user/${user.id}`}
                          className="font-semibold text-slate-800 hover:text-violet-600 dark:text-slate-100 dark:hover:text-violet-400 transition-colors"
                        >
                          {user.name}
                        </Link>
                        <div className="text-xs text-slate-400 dark:text-slate-500">
                          @{user.username}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4.5 text-sm text-slate-600 dark:text-slate-350">
                    <div className="flex items-center space-x-1.5 min-w-0">
                      <Mail className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                      <a href={`mailto:${user.email}`} className="hover:underline hover:text-violet-600 dark:hover:text-violet-400 truncate max-w-[160px]">
                        {user.email}
                      </a>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4.5 text-sm text-slate-600 dark:text-slate-350">
                    {user.phone}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4.5 text-sm text-slate-600 dark:text-slate-350">
                    <div className="flex items-center space-x-1.5 min-w-0">
                      <Globe className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                      <a
                        href={`https://${user.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-violet-600 dark:hover:text-violet-400 truncate max-w-[120px]"
                      >
                        {user.website}
                      </a>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4.5 text-sm text-slate-600 dark:text-slate-350">
                    {user.company.name}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4.5 text-sm text-slate-600 dark:text-slate-350">
                    {user.address.city}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4.5 text-right text-sm font-semibold">
                    <Link
                      to={`/user/${user.id}`}
                      className="inline-flex items-center justify-center space-x-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-500 hover:bg-violet-50 hover:text-violet-600 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-400 dark:hover:bg-violet-950/30 dark:hover:text-violet-400 transition-all active:scale-95"
                    >
                      <span>View</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
