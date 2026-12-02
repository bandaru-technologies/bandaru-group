import useSeo from '../hooks/useSeo';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { catalogApi } from '../api/client';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';

const TRUST = [
  ['🚚', 'Free Shipping', 'On all orders across India'],
  ['🔒', 'Secure Payments', 'UPI, cards & netbanking via Razorpay'],
  ['🧵', 'Authentic Weaves', 'Sourced directly from weavers'],
  ['💬', 'Personal Support', 'Call or WhatsApp us anytime'],
];

function Section({ eyebrow, title, link, children }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-amber-600">{eyebrow}</p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-gray-900 sm:text-3xl">{title}</h2>
        </div>
        {link && <Link to={link} className="text-sm font-semibold text-[#065f46] hover:underline">View all →</Link>}
      </div>
      {children}
    </section>
  );
}

export default function HomePage() {
  useSeo({ title: '', description: "Handwoven Kanchipuram, Banarasi and cotton handloom sarees from Bandaru Silks. Authentic weaves, delivered across India." });
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [newest, setNewest] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      catalogApi.categories(),
      catalogApi.featured(),
      catalogApi.products({ sort: 'newest', size: 100 }),
    ])
      .then(([cats, feat, all]) => {
        const items = all.content ?? [];
        setCategories(cats.map((c) => ({ ...c, image: items.find((p) => p.categorySlug === c.slug)?.imageUrls?.[0] })));
        setFeatured(feat);
        setNewest(items.slice(0, 8));
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#064e3b] via-[#065f46] to-[#047857] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-300">The Festive Edit</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-6xl">
              Handwoven silk,<br />made to be treasured
            </h1>
            <p className="mt-4 max-w-md text-emerald-100">
              Kanchipuram, Banarasi and handloom cotton sarees — curated across occasions, delivered to your door.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wider text-[#065f46] hover:bg-emerald-50">
                Shop now
              </Link>
              <Link to="/shop?sort=newest" className="border border-white px-8 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-white/10">
                New arrivals
              </Link>
            </div>
          </div>
          <div className="hidden grid-cols-2 gap-4 md:grid">
            {(featured.length ? featured : newest).slice(0, 2).map((p, i) => (
              <Link key={p.id} to={`/products/${p.slug}`} className={`aspect-[3/4] overflow-hidden bg-white/10 ${i === 1 ? 'mt-10' : ''}`}>
                <ProductImage src={p.imageUrls?.[0]} alt={p.name} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="border-b bg-stone-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 md:grid-cols-4">
          {TRUST.map(([icon, t, d]) => (
            <div key={t} className="flex items-center gap-3">
              <span className="text-2xl">{icon}</span>
              <div><p className="text-sm font-semibold text-gray-900">{t}</p><p className="text-xs text-gray-500">{d}</p></div>
            </div>
          ))}
        </div>
      </div>

      {error && <p className="mx-auto max-w-7xl px-4 pt-6 text-red-600">{error}</p>}

      <Section eyebrow="The wardrobe, considered" title="Find your way in">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {categories.map((c) => (
            <Link key={c.id} to={`/shop?category=${c.slug}`} className="group relative aspect-[3/4] overflow-hidden bg-stone-100">
              <ProductImage src={c.image} alt={c.name} className="transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
                <p className="font-serif text-lg font-semibold text-white">{c.name}</p>
                <p className="text-xs text-white/80">Explore →</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {newest.length > 0 && (
        <Section eyebrow="Just in" title="New arrivals" link="/shop?sort=newest">
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {newest.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Section>
      )}

      {featured.length > 0 && (
        <div className="bg-stone-50">
          <Section eyebrow="Handpicked" title="Featured sarees" link="/shop">
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
              {featured.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </Section>
        </div>
      )}

      <section className="bg-[#064e3b] px-4 py-14 text-center text-white">
        <h2 className="font-serif text-3xl font-semibold">Can't find what you're looking for?</h2>
        <p className="mt-2 text-emerald-100">Call or WhatsApp us on 77777 — we'll help you pick the perfect saree.</p>
      </section>
    </div>
  );
}
