import { useAuth } from '@/contexts/AuthContext';

export function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-stone-900 dark:text-white">
        Dashboard
      </h1>
      <p className="text-stone-600 dark:text-stone-400">
        Welcome, {user?.email}. This view is restricted to Managers.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard title="Total Products" value="—" subtitle="From API" />
        <StatCard title="Low Stock" value="—" subtitle="From API" />
        <StatCard title="Categories" value="—" subtitle="From API" />
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string;
  subtitle: string;
}) {
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 shadow-sm">
      <p className="text-sm font-medium text-stone-500 dark:text-stone-400">
        {title}
      </p>
      <p className="text-2xl font-bold text-stone-900 dark:text-white mt-1">
        {value}
      </p>
      <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">
        {subtitle}
      </p>
    </div>
  );
}
