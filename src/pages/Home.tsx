import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

export function Home() {
  const { isAuthenticated, canAccessDashboard } = useAuth();
  const { theme, toggleTheme } = useTheme();

  if (isAuthenticated) {
    return <Navigate to={canAccessDashboard ? '/dashboard' : '/products'} replace />;
  }

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex flex-col">
      <header className="border-b border-stone-200 dark:border-stone-800 px-4 py-3 flex justify-end">
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2 rounded-lg border border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800"
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-12">
        <h1 className="text-3xl font-bold text-stone-900 dark:text-white mb-2">
          Commodities Management
        </h1>
        <p className="text-stone-600 dark:text-stone-400 mb-8 max-w-md">
          Manage products and operations with role-based access. Sign in as Manager or Store Keeper.
        </p>
        <Link
          to="/login"
          className="inline-block px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}
