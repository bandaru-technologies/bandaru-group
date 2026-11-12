import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { catalogApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ComingSoonImage from '../components/ComingSoonImage';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addItem, loading: cartLoading } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setProduct(null);
    setAdded(false);
    catalogApi
      .bySlug(slug)
      .then(setProduct)
      .catch((err) => setError(err.message));
  }, [slug]);

  async function handleAddToCart() {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/products/${slug}` } } });
      return;
    }
    const ok = await addItem(product.id, quantity);
    setAdded(ok);
  }

  if (error) return <p className="mx-auto max-w-6xl px-4 py-12 text-red-600">{error}</p>;
  if (!product) return <p className="mx-auto max-w-6xl px-4 py-12 text-gray-500">Loading…</p>;

  const discount = product.mrp && product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/shop" className="text-sm text-[#065f46]">← Back to Shop</Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div>
          <div className="aspect-[4/5] overflow-hidden rounded-xl bg-gray-100">
            <ComingSoonImage />
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-[#065f46]">{product.categoryName}</p>
          <h1 className="mt-1 text-2xl font-bold text-gray-800">{product.name}</h1>

          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-[#065f46]">
              ₹{Number(product.price).toLocaleString('en-IN')}
            </span>
            {product.mrp && (
              <span className="text-gray-400 line-through">
                ₹{Number(product.mrp).toLocaleString('en-IN')}
              </span>
            )}
            {discount && <span className="text-sm font-semibold text-green-600">{discount}% off</span>}
          </div>

          <p className="mt-4 text-gray-600">{product.description}</p>

          <p className="mt-4 text-sm">
            {product.stockQuantity > 0 ? (
              <span className="font-medium text-green-600">In stock</span>
            ) : (
              <span className="font-medium text-red-600">Out of stock</span>
            )}
          </p>

          {product.stockQuantity > 0 && (
            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-gray-300">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-lg"
                >
                  −
                </button>
                <span className="w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stockQuantity, q + 1))}
                  className="px-3 py-1.5 text-lg"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={cartLoading}
                className="rounded-full bg-[#065f46] px-8 py-2.5 font-semibold text-white disabled:opacity-60"
              >
                {cartLoading ? 'Adding…' : 'Add to Cart'}
              </button>
            </div>
          )}

          {added && (
            <p className="mt-3 text-sm text-green-600">
              Added to cart! <Link to="/cart" className="underline">View Cart</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
