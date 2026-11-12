import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const EMPTY_ADDRESS = {
  fullName: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  pincode: '',
  country: 'India',
};

export default function CheckoutPage() {
  const { token, username } = useAuth();
  const { cart, refresh } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState({ ...EMPTY_ADDRESS, fullName: username || '' });
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState(null);

  function updateField(field, value) {
    setAddress((prev) => ({ ...prev, [field]: value }));
  }

  async function handlePlaceOrder(e) {
    e.preventDefault();
    setError(null);
    setPlacing(true);
    try {
      const created = await orderApi.create(token, { newAddress: address });

      const rzp = new window.Razorpay({
        key: created.razorpayKeyId,
        amount: created.amountInPaise,
        currency: created.currency,
        name: 'Bandaru Silks',
        description: `Order ${created.orderNumber}`,
        order_id: created.razorpayOrderId,
        prefill: { name: address.fullName, contact: address.phone },
        theme: { color: '#065f46' },
        handler: async (response) => {
          try {
            await orderApi.verify(token, {
              orderId: created.orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            await refresh();
            navigate(`/orders/${created.orderId}`);
          } catch (err) {
            setError(err.message);
          }
        },
        modal: {
          ondismiss: () => setPlacing(false),
        },
      });
      rzp.open();
    } catch (err) {
      setError(err.message);
      setPlacing(false);
    }
  }

  if (!cart.items.length) {
    return <p className="mx-auto max-w-3xl px-4 py-16 text-center text-gray-500">Your cart is empty.</p>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800">Checkout</h1>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <form onSubmit={handlePlaceOrder} className="space-y-4">
          <h2 className="font-semibold text-gray-700">Shipping Address</h2>
          {[
            ['fullName', 'Full Name'],
            ['phone', 'Phone'],
            ['line1', 'Address Line 1'],
            ['line2', 'Address Line 2 (optional)'],
            ['city', 'City'],
            ['state', 'State'],
            ['pincode', 'Pincode'],
          ].map(([field, label]) => (
            <input
              key={field}
              required={field !== 'line2'}
              value={address[field]}
              onChange={(e) => updateField(field, e.target.value)}
              placeholder={label}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
            />
          ))}

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={placing}
            className="w-full rounded-full bg-[#065f46] py-3 font-semibold text-white disabled:opacity-60"
          >
            {placing ? 'Processing…' : `Pay ₹${Number(cart.subtotal).toLocaleString('en-IN')}`}
          </button>
        </form>

        <div className="rounded-xl border border-gray-200 p-4">
          <h2 className="font-semibold text-gray-700">Order Summary</h2>
          <div className="mt-3 space-y-2">
            {cart.items.map((item) => (
              <div key={item.productId} className="flex justify-between text-sm">
                <span>{item.productName} × {item.quantity}</span>
                <span>₹{Number(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-gray-200 pt-3 font-semibold">
            <span>Total</span>
            <span className="text-[#065f46]">₹{Number(cart.subtotal).toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
