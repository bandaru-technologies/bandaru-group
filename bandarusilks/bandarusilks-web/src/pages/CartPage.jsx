import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';
import useSeo from '../hooks/useSeo';

const money = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

function Message({ text, cta, to }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="font-serif text-2xl text-gray-800">{text}</p>
      <Link to={to} className="mt-6 inline-block bg-[#065f46] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white">
        {cta}
      </Link>
    </div>
  );
}

export default function CartPage() {
  const { isAuthenticated } = useAuth();
  const { cart, updateItem, removeItem, loading } = useCart();
  const navigate = useNavigate();
  useSeo({ title: 'Your cart', description: 'Review the sarees in your cart.' });

  if (!isAuthenticated) return <Message text="Please log in to view your cart" cta="Login" to="/login" />;
  if (!cart.items.length) return <Message text="Your cart is empty" cta="Continue shopping" to="/shop" />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-serif text-3xl font-semibold text-gray-900">
        Your cart <span className="text-base font-normal text-gray-500">({cart.items.length} item{cart.items.length > 1 ? 's' : ''})</span>
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="divide-y rounded-2xl bg-white ring-1 ring-gray-100">
          {cart.items.map((item) => (
            <div key={item.productId} className="flex gap-4 p-4">
              <div className="h-28 w-20 shrink-0 overflow-hidden bg-stone-100">
                <ProductImage src={item.imageUrl} alt={item.productName} />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="font-medium text-gray-900">{item.productName}</p>
                    <p className="text-sm text-gray-500">{money(item.price)} each</p>
                  </div>
                  <p className="font-semibold text-gray-900">{money(item.price * item.quantity)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-gray-300">
                    <button onClick={() => updateItem(item.productId, Math.max(1, item.quantity - 1))} disabled={loading} className="px-3 py-1 text-lg">−</button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => updateItem(item.productId, item.quantity + 1)} disabled={loading} className="px-3 py-1 text-lg">+</button>
                  </div>
                  <button onClick={() => removeItem(item.productId)} disabled={loading} className="text-sm text-gray-400 hover:text-red-600">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-2xl bg-stone-50 p-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-900">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-gray-600">Subtotal</dt><dd>{money(cart.subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-600">Shipping</dt><dd className="text-green-700">Free</dd></div>
            <div className="flex justify-between border-t pt-3 text-base font-semibold"><dt>Total</dt><dd className="text-[#065f46]">{money(cart.subtotal)}</dd></div>
          </dl>
          <button onClick={() => navigate('/checkout')} className="mt-6 w-full bg-[#065f46] py-3 text-sm font-semibold uppercase tracking-wider text-white">
            Proceed to checkout
          </button>
          <Link to="/shop" className="mt-3 block text-center text-sm text-gray-600 underline">Continue shopping</Link>
          <p className="mt-4 text-center text-xs text-gray-500">🔒 Secure payment via Razorpay</p>
        </aside>
      </div>
    </div>
  );
}
