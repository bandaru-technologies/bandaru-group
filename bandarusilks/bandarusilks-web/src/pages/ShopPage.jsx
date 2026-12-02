import useSeo from '../hooks/useSeo';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { catalogApi } from '../api/client';
import ProductCard from '../components/ProductCard';

const SORTS = [
  ['', 'Featured'],
  ['newest', 'New arrivals'],
  ['price_asc', 'Price: low to high'],
  ['price_desc', 'Price: high to low'],
];
const PRICES = [
  ['', 'Any price', 0, Infinity],
  ['u2', 'Under ₹2,000', 0, 2000],
  ['2-5', '₹2,000 – ₹5,000', 2000, 5000],
  ['5-10', '₹5,000 – ₹10,000', 5000, 10000],
  ['o10', 'Above ₹10,000', 10000, Infinity],
];

export default function ShopPage() {
  useSeo({ title: 'Shop sarees', description: "Browse silk and handloom sarees by category, price and fabric." });
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || '';

  const [priceKey, setPriceKey] = useState('');
  const [inStock, setInStock] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const sentinelRef = useRef(null);
  const hasMore = page + 1 < totalPages;

  useEffect(() => { catalogApi.categories().then(setCategories).catch(() => {}); }, []);

  useEffect(() => {
    setPage(0);
    setProducts([]);
    setTotalPages(1);
  }, [category, search, sort]);

  const loadPage = useCallback((p) => {
    setLoading(true);
    setError(null);
    catalogApi.products({ category, search, page: p, sort })
      .then((data) => {
        const content = data.content ?? data;
        setProducts((prev) => (p === 0 ? content : [...prev, ...content]));
        setTotalPages(data.totalPages ?? 1);
        setTotal(data.totalElements ?? content.length);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [category, search, sort]);

  useEffect(() => { loadPage(page); }, [loadPage, page]);

  useEffect(() => {
    if (!hasMore || loading) return undefined;
    const node = sentinelRef.current;
    if (!node) return undefined;
    const obs = new IntersectionObserver((e) => { if (e[0].isIntersecting) setPage((p) => p + 1); }, { rootMargin: '400px' });
    obs.observe(node);
    return () => obs.disconnect();
  }, [hasMore, loading]);

  const visible = useMemo(() => {
    const [, , min, max] = PRICES.find((p) => p[0] === priceKey);
    return products.filter((p) => p.price >= min && p.price < max && (!inStock || p.stockQuantity > 0));
  }, [products, priceKey, inStock]);

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next);
  }

  const activeCategory = categories.find((c) => c.slug === category);
  const optionClass = (on) => `block w-full py-1 text-left text-sm ${on ? 'font-semibold text-[#065f46]' : 'text-gray-600 hover:text-gray-900'}`;

  const filters = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-900">Category</h3>
        <button onClick={() => setParam('category', '')} className={optionClass(category === '')}>All</button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setParam('category', c.slug)} className={optionClass(category === c.slug)}>{c.name}</button>
        ))}
      </div>
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-900">Price</h3>
        {PRICES.map(([k, label]) => (
          <button key={k} onClick={() => setPriceKey(k)} className={optionClass(priceKey === k)}>{label}</button>
        ))}
      </div>
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> In stock only
      </label>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="border-b pb-4">
        <h1 className="font-serif text-3xl font-semibold text-gray-900">
          {search ? `Results for “${search}”` : activeCategory?.name ?? 'All Sarees & Textiles'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">{total} products</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button onClick={() => setShowFilters((s) => !s)} className="border px-4 py-1.5 text-sm md:hidden">
          {showFilters ? 'Hide filters' : 'Filters'}
        </button>
        <label className="ml-auto flex items-center gap-2 text-sm text-gray-600">
          Sort by
          <select value={sort} onChange={(e) => setParam('sort', e.target.value)} className="border px-2 py-1.5">
            {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-6 flex gap-8">
        <aside className={`${showFilters ? 'block' : 'hidden'} w-52 shrink-0 md:block`}>{filters}</aside>
        <div className="flex-1">
          {error && <p className="text-red-600">{error}</p>}
          {!loading && !error && visible.length === 0 && <p className="text-gray-500">No products match your filters.</p>}
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div ref={sentinelRef} className="flex justify-center py-8">
            {loading && <p className="text-sm text-gray-500">Loading…</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
