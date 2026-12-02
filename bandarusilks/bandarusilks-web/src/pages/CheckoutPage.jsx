import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';
import useSeo from '../hooks/useSeo';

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

  useSeo({ title: 'Checkout', description: 'Complete your Bandaru Silks order.' });
  const [address, setAddress] = useState({ ...EMPTY_ADDRESS, fullName: username || '' });
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState(null);

  function updateField(field, value) {
    setAddress((prev) => ({ ...prev, [field]: value }));
  }

  async function handlePlaceOrder(e) {
    e.preventDefault();
    setError(null);
    if (!/^[6-9]\d{9}$/.test(address.phone.trim())) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^\d{6}$/.test(address.pincode.trim())) {
      setError('Enter a valid 6-digit pincode.');
      return;
    }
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

  const money = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
  const fields = [
    ['fullName', 'Full name', 'sm:col-span-2'],
    ['phone', 'Mobile number', ''],
    ['pincode', 'Pincode', ''],
    ['line1', 'Address line 1', 'sm:col-span-2'],
    ['line2', 'Address line 2 (optional)', 'sm:col-span-2'],
    ['city', 'City', ''],
    ['state', 'State', ''],
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-serif text-3xl font-semibold text-gray-900">Checkout</h1>
      <p className="mt-1 text-sm text-gray-500">Shipping details → Secure payment → Confirmation</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handlePlaceOrder} className="rounded-2xl bg-white p-6 ring-1 ring-gray-100">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-900">Shipping address</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {fields.map(([field, label, span]) => (
              <input
                key={field}
                required={field !== 'line2'}
                value={address[field]}
                onChange={(e) => updateField(field, e.target.value)}
                placeholder={label}
                inputMode={field === 'phone' || field === 'pincode' ? 'numeric' : undefined}
                className={`rounded-lg border border-gray-300 px-4 py-2.5 focus:border-[#065f46] focus:outline-none ${span}`}
              />
            ))}
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={placing}
            className="mt-6 w-full bg-[#065f46] py-3 text-sm font-semibold uppercase tracking-wider text-white disabled:opacity-60"
          >
            {placing ? 'Processing…' : `Pay ${money(cart.subtotal)}`}
          </button>
          <p className="mt-3 text-center text-xs text-gray-500">🔒 UPI, cards and netbanking via Razorpay</p>
        </form>

        <aside className="h-fit rounded-2xl bg-stone-50 p-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-900">Order summary</h2>
          <div className="mt-4 space-y-3">
            {cart.items.map((item) => (
              <div key={item.productId} className="flex items-center gap-3 text-sm">
                <div className="h-16 w-12 shrink-0 overflow-hidden bg-stone-200">
                  <ProductImage src={item.imageUrl} alt="" />
                </div>
                <span className="flex-1">{item.productName} <span className="text-gray-500">× {item.quantity}</span></span>
                <span className="font-medium">{money(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-gray-600">Shipping</dt><dd className="text-green-700">Free</dd></div>
            <div className="flex justify-between text-base font-semibold"><dt>Total</dt><dd className="text-[#065f46]">{money(cart.subtotal)}</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
