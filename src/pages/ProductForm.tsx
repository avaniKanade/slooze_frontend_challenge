import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const defaultValues = {
  name: '',
  sku: '',
  quantity: 0,
  unit: '',
  category: '',
};

export function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(defaultValues);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await fetch(`/api/products/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      } else {
        await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      }
      navigate('/products');
    } catch {
      // Mock: no backend yet, just navigate
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-stone-900 dark:text-white">
        {isEdit ? 'Edit Product' : 'Add Product'}
      </h1>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 p-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            Name *
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="sku" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            SKU
          </label>
          <input
            id="sku"
            value={form.sku}
            onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
            className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            Quantity *
          </label>
          <input
            id="quantity"
            type="number"
            min={0}
            required
            value={form.quantity || ''}
            onChange={(e) => setForm((f) => ({ ...f, quantity: Number(e.target.value) || 0 }))}
            className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="unit" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            Unit
          </label>
          <input
            id="unit"
            value={form.unit}
            onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
            placeholder="kg, bags, etc."
            className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            Category
          </label>
          <input
            id="category"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white"
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white font-medium"
          >
            {loading ? 'Saving…' : isEdit ? 'Update' : 'Create'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
