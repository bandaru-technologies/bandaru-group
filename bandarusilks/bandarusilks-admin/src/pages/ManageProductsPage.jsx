import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { imageApi, productApi } from '../api/client';
import compressImage from '../lib/compressImage';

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
  const [uploading, setUploading] = useState(false);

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

  const imageList = form.imageUrls.split('\n').map((u) => u.trim()).filter(Boolean);
  const setImages = (list) => setForm((f) => ({ ...f, imageUrls: list.join('\n') }));

  async function handleFiles(e) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (!files.length) return;
    setUploading(true);
    setError(null);
    try {
      const urls = [];
      for (const file of files) {
        urls.push(await imageApi.upload(token, await compressImage(file)));
      }
      setImages([...imageList, ...urls]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function saveStock(p, value) {
    const n = Number(value);
    if (value === '' || Number.isNaN(n) || n < 0 || n === p.stockQuantity) return;
    setError(null);
    try {
      const updated = await productApi.updateStock(token, p.id, n);
      setProducts((list) => list.map((x) => (x.id === p.id ? updated : x)));
      setMessage(`Stock for "${p.name}" set to ${n}.`);
    } catch (err) {
      setError(err.message);
    }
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
        <div className="md:col-span-2">
          <p className="mb-2 text-sm font-medium text-gray-700">Photos</p>
          <div className="flex flex-wrap gap-3">
            {imageList.map((url, i) => (
              <div key={url} className="relative h-24 w-20 overflow-hidden rounded-lg ring-1 ring-gray-200">
                <img src={url} alt="" className="h-full w-full object-cover" />
                {i === 0 && <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-center text-[10px] text-white">Cover</span>}
                <button type="button" onClick={() => setImages(imageList.filter((u) => u !== url))}
                  className="absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-white/90 text-xs text-red-600">✕</button>
              </div>
            ))}
            <label className="flex h-24 w-20 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 text-xs text-gray-500 hover:border-[#065f46] hover:text-[#065f46]">
              <span className="text-2xl">{uploading ? '…' : '＋'}</span>
              {uploading ? 'Uploading' : 'Upload'}
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} disabled={uploading} />
            </label>
          </div>
          <textarea placeholder="…or paste image URLs (one per line)" rows={2} value={form.imageUrls} onChange={set('imageUrls')} className={`${input} mt-3 w-full text-xs`} />
        </div>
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
                <td className="p-3">
                  <input
                    type="number" min="0" defaultValue={p.stockQuantity} key={`${p.id}-${p.stockQuantity}`}
                    onBlur={(e) => saveStock(p, e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                    className={`w-20 rounded-md border px-2 py-1 ${p.stockQuantity < 5 ? 'border-red-300 bg-red-50 text-red-700' : 'border-gray-200'}`}
                  />
                </td>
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
