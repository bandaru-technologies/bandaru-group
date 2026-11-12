import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ComingSoonImage from '../components/ComingSoonImage';

export default function CartPage() {
  const { isAuthenticated } = useAuth();
  const { cart, updateItem, removeItem, loading } = useCart();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-gray-600">Please log in to view your cart.</p>
        <Link to="/login" className="mt-4 inline-block rounded-full bg-[#065f46] px-6 py-2 text-white">
          Login
        </Link>
      </div>
    );
  }

  if (!cart.items.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-gray-600">Your cart is empty.</p>
        <Link to="/shop" className="mt-4 inline-block rounded-full bg-[#065f46] px-6 py-2 text-white">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800">Your Cart</h1>

      <div className="mt-6 divide-y divide-gray-200 rounded-xl border border-gray-200">
        {cart.items.map((item) => (
          <div key={item.productId} className="flex items-center gap-4 p-4">
            <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg">
              <ComingSoonImage compact />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-800">{item.productName}</p>
              <p className="text-sm text-gray-500">₹{Number(item.price).toLocaleString('en-IN')}</p>
            </div>
            <div className="flex items-center rounded-full border border-gray-300">
              <button
                onClick={() => updateItem(item.productId, Math.max(1, item.quantity - 1))}
                disabled={loading}
                className="px-3 py-1 text-lg"
              >
                −
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                onClick={() => updateItem(item.productId, item.quantity + 1)}
                disabled={loading}
                className="px-3 py-1 text-lg"
              >
                +
              </button>
            </div>
            <p className="w-24 text-right font-semibold text-[#065f46]">
              ₹{Number(item.price * item.quantity).toLocaleString('en-IN')}
            </p>
            <button
              onClick={() => removeItem(item.productId)}
              disabled={loading}
              className="text-sm text-gray-400 hover:text-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-xl bg-gray-50 p-4">
        <span className="text-lg font-semibold text-gray-800">Subtotal</span>
        <span className="text-lg font-bold text-[#065f46]">
          ₹{Number(cart.subtotal).toLocaleString('en-IN')}
        </span>
      </div>

      <button
        onClick={() => navigate('/checkout')}
        className="mt-6 w-full rounded-full bg-[#065f46] py-3 font-semibold text-white"
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
