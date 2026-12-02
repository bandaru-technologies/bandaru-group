import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { catalogApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import WishlistButton from '../components/WishlistButton';
import Reviews from '../components/Reviews';
import Stars from '../components/Stars';
import useSeo from '../hooks/useSeo';

const money = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addItem, loading: cartLoading } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [active, setActive] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    setProduct(null); setAdded(false); setActive(0); setQuantity(1); setError(null);
    window.scrollTo(0, 0);
    catalogApi.bySlug(slug).then((p) => {
      setProduct(p);
      catalogApi.products({ category: p.categorySlug, size: 5 })
        .then((d) => setRelated((d.content ?? []).filter((x) => x.id !== p.id).slice(0, 4)))
        .catch(() => {});
    }).catch((e) => setError(e.message));
  }, [slug]);

  async function handleAddToCart(goCheckout) {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/products/${slug}` } } });
      return;
    }
    const ok = await addItem(product.id, quantity);
    setAdded(ok);
    if (ok && goCheckout) navigate('/cart');
  }

  useSeo({
    title: product?.name,
    description: product ? (product.description || `${product.name} — handwoven ${product.categoryName ?? 'saree'} at Bandaru Silks`).slice(0, 160) : undefined,
    image: product?.imageUrls?.[0],
    jsonLd: product && {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.imageUrls,
      offers: {
        '@type': 'Offer', priceCurrency: 'INR', price: product.price,
        availability: product.stockQuantity > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      },
      ...(summary?.count ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: summary.average, reviewCount: summary.count } } : {}),
    },
  });

  if (error) return <p className="mx-auto max-w-7xl px-4 py-12 text-red-600">{error}</p>;
  if (!product) return <p className="mx-auto max-w-7xl px-4 py-12 text-gray-500">Loading…</p>;

  const images = product.imageUrls?.length ? product.imageUrls : [null];
  const discount = product.mrp && product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : null;
  const inStock = product.stockQuantity > 0;
  const specs = [['Fabric', product.fabric], ['Colour', product.color], ['Category', product.categoryName]].filter(([, v]) => v);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav className="text-xs text-gray-500">
        <Link to="/" className="hover:underline">Home</Link> / <Link to="/shop" className="hover:underline">Shop</Link>
        {' / '}<Link to={`/shop?category=${product.categorySlug}`} className="hover:underline">{product.categoryName}</Link>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="flex flex-col-reverse gap-3 md:flex-row">
          {images.length > 1 && (
            <div className="flex gap-2 md:flex-col">
              {images.map((src, i) => (
                <button key={i} onClick={() => setActive(i)}
                  className={`h-20 w-16 shrink-0 overflow-hidden border-2 ${i === active ? 'border-[#065f46]' : 'border-transparent'}`}>
                  <ProductImage src={src} alt="" />
                </button>
              ))}
            </div>
          )}
          <div className="aspect-[3/4] flex-1 overflow-hidden bg-stone-100">
            <ProductImage src={images[active]} alt={product.name} />
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-amber-600">{product.categoryName}</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-gray-900">{product.name}</h1>
          {summary?.count > 0 && (
            <a href="#reviews" className="mt-1 inline-block text-sm text-gray-600">
              <Stars value={summary.average} /> {summary.average} ({summary.count})
            </a>
          )}

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-gray-900">{money(product.price)}</span>
            {discount && <span className="text-gray-400 line-through">{money(product.mrp)}</span>}
            {discount && <span className="bg-green-100 px-2 py-0.5 text-sm font-semibold text-green-700">{discount}% off</span>}
          </div>
          <p className="text-xs text-gray-500">Inclusive of all taxes · Free shipping</p>

          <p className="mt-4 text-sm">
            {!inStock ? <span className="font-medium text-red-600">Sold out</span>
              : product.stockQuantity < 5 ? <span className="font-medium text-amber-600">Hurry — only {product.stockQuantity} left</span>
              : <span className="font-medium text-green-600">In stock</span>}
          </p>

          {inStock && (
            <>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex items-center border border-gray-300">
                  <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-4 py-2 text-lg">−</button>
                  <span className="w-8 text-center">{quantity}</span>
                  <button onClick={() => setQuantity((q) => Math.min(product.stockQuantity, q + 1))} className="px-4 py-2 text-lg">+</button>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button onClick={() => handleAddToCart(false)} disabled={cartLoading}
                  className="border border-[#065f46] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-[#065f46] disabled:opacity-60">
                  {cartLoading ? 'Adding…' : 'Add to cart'}
                </button>
                <button onClick={() => handleAddToCart(true)} disabled={cartLoading}
                  className="bg-[#065f46] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white disabled:opacity-60">
                  Buy now
                </button>
                <WishlistButton product={product} className="!h-12 !w-12 border border-gray-300" />
              </div>
            </>
          )}
          {added && <p className="mt-3 text-sm text-green-600">Added to cart! <Link to="/cart" className="underline">View cart</Link></p>}

          <div className="mt-6 grid grid-cols-3 gap-2 border-y py-4 text-center text-xs text-gray-600">
            <div>🚚<br />Free shipping</div><div>🔒<br />Secure payment</div><div>🧵<br />Authentic weave</div>
          </div>

          {product.description && (
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-900">Description</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-600">{product.description}</p>
            </div>
          )}
          {specs.length > 0 && (
            <dl className="mt-6 divide-y border text-sm">
              {specs.map(([k, v]) => (
                <div key={k} className="flex px-4 py-2"><dt className="w-28 text-gray-500">{k}</dt><dd className="font-medium text-gray-900">{v}</dd></div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <Reviews slug={slug} onSummary={setSummary} />

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-serif text-2xl font-semibold text-gray-900">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
