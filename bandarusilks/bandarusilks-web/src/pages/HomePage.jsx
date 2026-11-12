import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { catalogApi } from '../api/client';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([catalogApi.categories(), catalogApi.featured()])
      .then(([cats, products]) => {
        setCategories(cats);
        setFeatured(products);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section className="bg-gradient-to-br from-[#065f46] to-[#047857] px-4 py-20 text-center text-white">
        <h1 className="text-3xl font-bold sm:text-5xl">Handwoven Silk, Delivered to Your Door</h1>
        <p className="mx-auto mt-4 max-w-xl text-emerald-100">
          Authentic Kanchipuram, Banarasi & cotton handloom sarees, curated for every occasion.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#065f46] shadow hover:bg-emerald-50"
        >
          Shop Now
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-xl font-bold text-gray-800">Shop by Category</h2>
        {loading && <p className="mt-4 text-gray-500">Loading categories…</p>}
        {error && <p className="mt-4 text-red-600">{error}</p>}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/shop?category=${c.slug}`}
              className="rounded-xl border border-gray-200 p-4 text-center font-medium text-gray-700 transition hover:border-[#065f46] hover:text-[#065f46]"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Featured Sarees</h2>
          <Link to="/shop" className="text-sm font-semibold text-[#065f46]">View all →</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
