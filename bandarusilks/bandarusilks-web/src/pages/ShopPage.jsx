import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { catalogApi } from '../api/client';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || '';

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const sentinelRef = useRef(null);
  const hasMore = page + 1 < totalPages;

  useEffect(() => {
    catalogApi.categories().then(setCategories).catch(() => {});
  }, []);

  // Reset to a fresh first page whenever the filters change.
  useEffect(() => {
    setPage(0);
    setProducts([]);
    setTotalPages(1);
  }, [category, search, sort]);

  const loadPage = useCallback(
    (pageToLoad) => {
      setLoading(true);
      setError(null);
      catalogApi
        .products({ category, search, page: pageToLoad, sort })
        .then((data) => {
          const content = data.content ?? data;
          setProducts((prev) => (pageToLoad === 0 ? content : [...prev, ...content]));
          setTotalPages(data.totalPages ?? 1);
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    },
    [category, search, sort],
  );

  useEffect(() => {
    loadPage(page);
  }, [loadPage, page]);

  // Infinite scroll: when the sentinel at the bottom of the grid enters the
  // viewport, bump the page so loadPage fetches and appends the next batch —
  // mirrors Pothys' auto-loading collection scroll instead of numbered pages.
  useEffect(() => {
    if (!hasMore || loading) return undefined;
    const node = sentinelRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage((p) => p + 1);
        }
      },
      { rootMargin: '400px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  function selectCategory(slug) {
    const next = new URLSearchParams(searchParams);
    if (slug) next.set('category', slug);
    else next.delete('category');
    setSearchParams(next);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800">
        {search ? `Search: "${search}"` : 'Shop All Sarees'}
      </h1>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => selectCategory('')}
          className={`rounded-full px-4 py-1.5 text-sm font-medium ${
            category === '' ? 'bg-[#065f46] text-white' : 'border border-gray-300 text-gray-600'
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => selectCategory(c.slug)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              category === c.slug ? 'bg-[#065f46] text-white' : 'border border-gray-300 text-gray-600'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {error && <p className="mt-8 text-red-600">{error}</p>}
      {!loading && !error && products.length === 0 && (
        <p className="mt-8 text-gray-500">No products found.</p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* Sentinel + status row: the observer above triggers the next page
          fetch once this scrolls into view, so products keep appending. */}
      <div ref={sentinelRef} className="mt-8 flex justify-center py-4">
        {loading && <p className="text-sm text-gray-500">Loading more sarees…</p>}
        {!loading && !hasMore && products.length > 0 && (
          <p className="text-sm text-gray-400">You've reached the end — that's all for now!</p>
        )}
      </div>
    </div>
  );
}
