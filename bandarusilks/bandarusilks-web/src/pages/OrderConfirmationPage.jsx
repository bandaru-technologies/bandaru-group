import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { orderApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

const STATUS_LABELS = {
  CREATED: 'Payment Pending',
  PAID: 'Paid',
  PAYMENT_FAILED: 'Payment Failed',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

export default function OrderConfirmationPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    orderApi
      .get(token, id)
      .then(setOrder)
      .catch((err) => setError(err.message));
  }, [token, id]);

  if (error) return <p className="mx-auto max-w-3xl px-4 py-16 text-center text-red-600">{error}</p>;
  if (!order) return <p className="mx-auto max-w-3xl px-4 py-16 text-center text-gray-500">Loading…</p>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-xl border border-gray-200 p-6 text-center">
        <p className="text-3xl">{order.status === 'PAID' ? '✅' : '📦'}</p>
        <h1 className="mt-2 text-xl font-bold text-gray-800">
          {order.status === 'PAID' ? 'Order Confirmed!' : STATUS_LABELS[order.status]}
        </h1>
        <p className="mt-1 text-sm text-gray-500">Order #{order.orderNumber}</p>
      </div>

      <div className="mt-6 rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-700">Items</h2>
        <div className="mt-3 space-y-2">
          {order.items.map((item) => (
            <div key={item.productId} className="flex justify-between text-sm">
              <span>{item.productName} × {item.quantity}</span>
              <span>₹{Number(item.unitPrice * item.quantity).toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between border-t border-gray-200 pt-3 font-semibold">
          <span>Total</span>
          <span className="text-[#065f46]">₹{Number(order.totalAmount).toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-700">Shipping To</h2>
        <p className="mt-2 text-sm text-gray-600">
          {order.shipFullName}<br />
          {order.shipLine1}{order.shipLine2 ? `, ${order.shipLine2}` : ''}<br />
          {order.shipCity}, {order.shipState} {order.shipPincode}
        </p>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <Link to="/orders" className="rounded-full border border-[#065f46] px-6 py-2 text-[#065f46]">
          My Orders
        </Link>
        <Link to="/shop" className="rounded-full bg-[#065f46] px-6 py-2 text-white">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
