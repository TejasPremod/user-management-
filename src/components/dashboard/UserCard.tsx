import React from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../../types/user';
import { Mail, Phone, Globe, Briefcase, MapPin, ArrowUpRight } from 'lucide-react';

interface UserCardProps {
  user: User;
}

export const UserCard: React.FC<UserCardProps> = React.memo(({ user }) => {
  // Get initials for avatar placeholder
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="card-hover flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 shadow-sm relative overflow-hidden group">
      {/* Decorative top gradient glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-pink-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3.5">
            {/* Initials Avatar */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-fuchsia-100 font-bold text-violet-700 dark:from-violet-950/50 dark:to-fuchsia-950/50 dark:text-violet-400">
              {initials}
            </div>

            <div className="overflow-hidden">
              <h3 className="truncate font-semibold text-slate-800 dark:text-slate-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                {user.name}
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                @{user.username}
              </p>
            </div>
          </div>

          <Link
            to={`/user/${user.id}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-400 hover:bg-violet-50 hover:text-violet-600 dark:bg-slate-850 dark:text-slate-500 dark:hover:bg-violet-950/30 dark:hover:text-violet-400 transition-all active:scale-90"
            title="View Details"
          >
            <ArrowUpRight className="h-4.5 w-4.5" />
          </Link>
        </div>

        {/* Contact list with icons */}
        <div className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-slate-350">
          <div className="flex items-center space-x-2.5 min-w-0">
            <Mail className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
            <a href={`mailto:${user.email}`} className="truncate hover:underline hover:text-violet-600 dark:hover:text-violet-400">
              {user.email}
            </a>
          </div>
          <div className="flex items-center space-x-2.5">
            <Phone className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
            <span className="truncate">{user.phone}</span>
          </div>
          <div className="flex items-center space-x-2.5 min-w-0">
            <Globe className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
            <a
              href={`https://${user.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate hover:underline hover:text-violet-600 dark:hover:text-violet-400"
            >
              {user.website}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800 flex flex-col gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center space-x-2">
          <Briefcase className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
          <span className="font-semibold truncate">{user.company.name}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
          <span className="truncate">{user.address.city}</span>
        </div>
      </div>
    </div>
  );
});

UserCard.displayName = 'UserCard';
