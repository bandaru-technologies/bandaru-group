import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { productApi } from '../api/client';

const EMPTY = {
  name: '', description: '', categorySlug: '', price: '', mrp: '', fabric: '', color: '',
  stockQuantity: '1', imageUrls: '', featured: false,
};

const input = 'rounded-lg border border-gray-300 px-3 py-2 focus:border-[#065f46] focus:outline-none';

export default function ManageProductsPage({ onNavigate }) {
  const { token, isAuthenticated } = useAuth();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    productApi.list().then((page) => setProducts(page.content ?? [])).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    load();
    productApi.categories().then(setCategories).catch(() => {});
  }, [load]);

  if (!isAuthenticated) {
    return (
      <section className="mx-auto max-w-md px-6 py-16 text-center">
        <p className="text-gray-700">Please log in to manage products.</p>
        <button onClick={() => onNavigate('login')} className="mt-4 rounded-full bg-[#065f46] px-6 py-2 font-semibold text-white">
          Admin Login
        </button>
      </section>
    );
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  function startEdit(p) {
    setEditingId(p.id);
    setForm({
      name: p.name, description: p.description ?? '', categorySlug: p.categorySlug ?? '',
      price: String(p.price), mrp: p.mrp ? String(p.mrp) : '', fabric: p.fabric ?? '', color: p.color ?? '',
      stockQuantity: String(p.stockQuantity), imageUrls: (p.imageUrls ?? []).join('\n'), featured: p.featured,
    });
    setMessage(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function reset() {
    setEditingId(null);
    setForm(EMPTY);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    const body = {
      name: form.name,
      description: form.description,
      categorySlug: form.categorySlug || null,
      price: Number(form.price),
      mrp: form.mrp ? Number(form.mrp) : null,
      fabric: form.fabric,
      color: form.color,
      stockQuantity: Number(form.stockQuantity),
      imageUrls: form.imageUrls.split('\n').map((u) => u.trim()).filter(Boolean),
      featured: form.featured,
    };
    try {
      if (editingId) await productApi.update(token, editingId, body);
      else await productApi.create(token, body);
      setMessage(editingId ? 'Product updated — live on the storefront.' : 'Product added — live on the storefront.');
      reset();
      load();
    } catch (err) {
      setError(err.message.includes('403') ? 'Your account is not an admin.' : err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(p) {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    setError(null);
    setMessage(null);
    try {
      await productApi.remove(token, p.id);
      setMessage('Product deleted.');
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="font-serif text-2xl font-semibold text-gray-900">{editingId ? 'Edit product' : 'Add a product'}</h2>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 md:grid-cols-2">
        <input required placeholder="Name" value={form.name} onChange={set('name')} className={`${input} md:col-span-2`} />
        <textarea placeholder="Description" rows={3} value={form.description} onChange={set('description')} className={`${input} md:col-span-2`} />
        <select value={form.categorySlug} onChange={set('categorySlug')} className={input}>
          <option value="">Category (none)</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <input placeholder="Fabric" value={form.fabric} onChange={set('fabric')} className={input} />
        <input placeholder="Colour" value={form.color} onChange={set('color')} className={input} />
        <input required type="number" min="1" step="0.01" placeholder="Price (₹)" value={form.price} onChange={set('price')} className={input} />
        <input type="number" min="0" step="0.01" placeholder="MRP (₹, optional)" value={form.mrp} onChange={set('mrp')} className={input} />
        <input required type="number" min="0" placeholder="Stock quantity" value={form.stockQuantity} onChange={set('stockQuantity')} className={input} />
        <textarea placeholder="Image URLs (one per line)" rows={3} value={form.imageUrls} onChange={set('imageUrls')} className={`${input} md:col-span-2`} />
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={form.featured} onChange={set('featured')} /> Featured on home page
        </label>

        <div className="flex gap-3 md:col-span-2">
          <button type="submit" disabled={saving} className="rounded-full bg-[#065f46] px-6 py-2 font-semibold text-white hover:bg-[#047857] disabled:opacity-50">
            {saving ? 'Saving…' : editingId ? 'Update product' : 'Add product'}
          </button>
          {editingId && (
            <button type="button" onClick={reset} className="rounded-full border border-gray-300 px-6 py-2">Cancel</button>
          )}
        </div>
      </form>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {message && <p className="mt-4 text-sm text-emerald-700">{message}</p>}

      <h3 className="mt-12 font-serif text-xl font-semibold text-gray-900">Products ({products.length})</h3>
      <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
            <tr><th className="p-3">Product</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Stock</th><th className="p-3" /></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="flex items-center gap-3 p-3">
                  {p.imageUrls?.[0] && <img src={p.imageUrls[0]} alt="" className="h-10 w-10 rounded object-cover" />}
                  {p.name}
                </td>
                <td className="p-3">{p.categoryName ?? '—'}</td>
                <td className="p-3">₹{p.price}</td>
                <td className="p-3">{p.stockQuantity}</td>
                <td className="space-x-3 p-3 text-right">
                  <button onClick={() => startEdit(p)} className="text-[#065f46] underline">Edit</button>
                  <button onClick={() => handleDelete(p)} className="text-red-600 underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
