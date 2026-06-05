import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { UserProvider } from './context/UserContext';
import { Dashboard } from './pages/Dashboard';

// Lazy loading the User Detail Page for optimization
const UserDetail = React.lazy(() =>
  import('./pages/UserDetail').then((module) => ({ default: module.UserDetail }))
);

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <BrowserRouter>
          <Suspense
            fallback={
              <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600 dark:border-slate-800 dark:border-t-violet-400" />
                <p className="mt-4 text-sm font-semibold text-slate-550 dark:text-slate-400 animate-pulse">
                  Loading view...
                </p>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/user/:id" element={<UserDetail />} />
              {/* Catch-all redirect to Dashboard */}
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </UserProvider>
    </ThemeProvider>
  );
};

export default App;
