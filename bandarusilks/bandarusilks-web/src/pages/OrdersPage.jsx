import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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

export default function OrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    orderApi
      .list(token)
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800">My Orders</h1>

      {loading && <p className="mt-6 text-gray-500">Loading…</p>}
      {error && <p className="mt-6 text-red-600">{error}</p>}
      {!loading && !error && orders.length === 0 && (
        <p className="mt-6 text-gray-500">
          You haven't placed any orders yet.{' '}
          <Link to="/shop" className="text-[#065f46] underline">Start shopping</Link>
        </p>
      )}

      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="block rounded-xl border border-gray-200 p-4 transition hover:border-[#065f46]"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-800">Order #{order.orderNumber}</p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                  {' · '}
                  {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#065f46]">
                  ₹{Number(order.totalAmount).toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-gray-500">{STATUS_LABELS[order.status] ?? order.status}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
