import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import { fetchUserById } from '../services/api';
import type { User } from '../types/user';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { ErrorState } from '../components/common/ErrorState';
import { 
  ArrowLeft, User as UserIcon, 
  MapPin, Building, Briefcase, Map, Compass, ShieldCheck 
} from 'lucide-react';

export const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getUserById } = useUsers();
  
  const [user, setUser] = useState<User | undefined>(() => {
    if (id) {
      return getUserById(Number(id));
    }
    return undefined;
  });
  
  const [loading, setLoading] = useState<boolean>(!user);
  const [error, setError] = useState<string | null>(null);

  const loadSingleUser = async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUserById(userId);
      setUser(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch user details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user && id) {
      loadSingleUser(id);
    }
  }, [id, user]);

  const handleRetry = () => {
    if (id) {
      loadSingleUser(id);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:px-8 page-enter">
        {/* Back Button and Navigation */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
            <span>Back to Dashboard</span>
          </button>
        </div>

        {loading ? (
          /* Premium loading layout */
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600 dark:border-slate-800 dark:border-t-violet-400" />
            <p className="mt-4 text-sm font-semibold text-slate-550 dark:text-slate-400 animate-pulse">
              Retrieving user profile...
            </p>
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={handleRetry} />
        ) : user ? (
          <div className="space-y-6">
            {/* Top Profile Card */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
              {/* Background gradient blur */}
              <div className="absolute top-0 right-0 h-40 w-40 -translate-y-12 translate-x-12 rounded-full bg-violet-400/10 blur-3xl dark:bg-violet-400/5" />
              <div className="absolute bottom-0 left-0 h-32 w-32 translate-y-12 -translate-x-12 rounded-full bg-pink-400/10 blur-3xl dark:bg-pink-400/5" />

              <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:space-x-6 sm:text-left relative z-10">
                {/* Big Initials Avatar */}
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-3xl font-extrabold text-white shadow-lg shadow-violet-500/25">
                  {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                
                <div className="mt-4 sm:mt-0">
                  <div className="flex flex-col items-center sm:flex-row sm:space-x-2.5">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {user.name}
                    </h2>
                    <span className="inline-flex items-center space-x-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-450 mt-1.5 sm:mt-0">
                      <ShieldCheck className="h-3 w-3" />
                      <span>Verified Profile</span>
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                    @{user.username} &bull; User ID: #{user.id}
                  </p>
                </div>
              </div>
            </div>

            {/* Structured Details Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Basic Information */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-5">
                    <UserIcon className="h-5 w-5 text-violet-500" />
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Basic Information</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Full Name</span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.name}</span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Username</span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">@{user.username}</span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Email Address</span>
                      <a href={`mailto:${user.email}`} className="text-sm font-semibold text-violet-600 dark:text-violet-400 hover:underline">
                        {user.email}
                      </a>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Phone Number</span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.phone}</span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Website URL</span>
                      <a 
                        href={`https://${user.website}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-sm font-semibold text-violet-600 dark:text-violet-400 hover:underline"
                      >
                        {user.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-5">
                    <MapPin className="h-5 w-5 text-violet-500" />
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Address Details</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Street & Suite</span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.address.street}, {user.address.suite}</span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">City & Zipcode</span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.address.city}, {user.address.zipcode}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Latitude</span>
                        <div className="flex items-center space-x-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                          <Compass className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                          <span>{user.address.geo.lat}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Longitude</span>
                        <div className="flex items-center space-x-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                          <Compass className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                          <span>{user.address.geo.lng}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${user.address.geo.lat},${user.address.geo.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center space-x-2 rounded-xl bg-slate-105 border border-slate-200 hover:border-slate-300 dark:border-slate-800 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:bg-slate-850 dark:text-slate-350 dark:hover:bg-slate-800 dark:hover:text-white transition-all active:scale-[0.98]"
                  >
                    <Map className="h-4 w-4 text-violet-500" />
                    <span>View on Google Maps</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Company Information */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
              <div className="flex items-center space-x-2 mb-5">
                <Building className="h-5 w-5 text-violet-500" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Company Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Company Name</span>
                  <div className="flex items-center space-x-2 mt-1">
                    <Briefcase className="h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />
                    <span className="text-sm font-bold text-slate-850 dark:text-slate-150">{user.company.name}</span>
                  </div>
                </div>
                
                <div>
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Catch Phrase</span>
                  <p className="text-sm italic text-slate-655 dark:text-slate-300 mt-1 font-medium">
                    &ldquo;{user.company.catchPhrase}&rdquo;
                  </p>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Business Description</span>
                  <p className="text-sm text-slate-600 dark:text-slate-350 mt-1 capitalize">
                    {user.company.bs}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
};
