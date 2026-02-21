import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

// Mock data until GraphQL is connected
const MOCK_PRODUCTS = [
  { id: '1', name: 'Wheat', sku: 'WH-001', quantity: 1200, unit: 'kg', category: 'Grains', updatedAt: new Date().toISOString(), createdAt: new Date().toISOString() },
  { id: '2', name: 'Corn', sku: 'CR-002', quantity: 800, unit: 'kg', category: 'Grains', updatedAt: new Date().toISOString(), createdAt: new Date().toISOString() },
  { id: '3', name: 'Soybeans', sku: 'SB-003', quantity: 45, unit: 'bags', category: 'Legumes', updatedAt: new Date().toISOString(), createdAt: new Date().toISOString() },
];

export function ProductList() {
  const { canEditProducts } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white">
          Products
        </h1>
        {canEditProducts && (
          <Link
            to="/products/new"
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium transition-colors"
          >
            Add Product
          </Link>
        )}
      </div>
      <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-stone-50 dark:bg-stone-800/80">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-stone-700 dark:text-stone-300">Name</th>
              <th className="px-4 py-3 text-sm font-semibold text-stone-700 dark:text-stone-300">SKU</th>
              <th className="px-4 py-3 text-sm font-semibold text-stone-700 dark:text-stone-300">Quantity</th>
              <th className="px-4 py-3 text-sm font-semibold text-stone-700 dark:text-stone-300">Category</th>
              {canEditProducts && (
                <th className="px-4 py-3 text-sm font-semibold text-stone-700 dark:text-stone-300">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 dark:divide-stone-700">
            {MOCK_PRODUCTS.map((p) => (
              <tr key={p.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/50">
                <td className="px-4 py-3 text-stone-900 dark:text-white font-medium">{p.name}</td>
                <td className="px-4 py-3 text-stone-600 dark:text-stone-400">{p.sku ?? '—'}</td>
                <td className="px-4 py-3 text-stone-600 dark:text-stone-400">{p.quantity} {p.unit ?? ''}</td>
                <td className="px-4 py-3 text-stone-600 dark:text-stone-400">{p.category ?? '—'}</td>
                {canEditProducts && (
                  <td className="px-4 py-3">
                    <Link
                      to={`/products/${p.id}/edit`}
                      className="text-amber-600 dark:text-amber-400 hover:underline text-sm font-medium"
                    >
                      Edit
                    </Link>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
