import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderApi } from '../api/client';

const badge = {
  PAID: 'bg-green-100 text-green-800',
  SHIPPED: 'bg-blue-100 text-blue-800',
  DELIVERED: 'bg-emerald-100 text-emerald-800',
  PAYMENT_FAILED: 'bg-red-100 text-red-800',
  CANCELLED: 'bg-gray-200 text-gray-700',
};

export default function OrdersPage({ onNavigate }) {
  const { token, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    setError(null);
    orderApi.list(token).then(setOrders).catch((e) => setError(e.message));
  }, [token]);

  useEffect(() => { if (isAuthenticated) load(); }, [isAuthenticated, load]);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl p-10 text-center">
        <p className="mb-4">Please log in as admin to view orders.</p>
        <button onClick={() => onNavigate('login')} className="rounded-full bg-[#065f46] px-5 py-2 text-white">Admin Login</button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-serif text-2xl font-semibold text-gray-900">Customer orders</h1>
        <button onClick={load} className="rounded-full border border-gray-300 px-4 py-1.5 text-sm hover:border-[#065f46] hover:text-[#065f46]">Refresh</button>
      </div>
      {error && <p className="mb-4 rounded bg-red-50 p-3 text-red-700">Could not load orders (admin access required): {error}</p>}
      {orders && orders.length === 0 && <p className="text-gray-600">No orders placed yet.</p>}
      <div className="space-y-4">
        {(orders ?? []).map((o) => (
          <div key={o.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-semibold">{o.orderNumber}</span>
                <span className="ml-2 text-sm text-gray-500">{new Date(o.createdAt).toLocaleString()}</span>
              </div>
              <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${badge[o.status] ?? 'bg-gray-100'}`}>{o.status}</span>
            </div>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div className="text-sm">
                <p className="font-medium">{o.shipFullName} <span className="text-gray-500">(@{o.customerUsername})</span></p>
                <p>📞 {o.shipPhone}</p>
                <p>{[o.shipLine1, o.shipLine2, o.shipCity, o.shipState, o.shipPincode].filter(Boolean).join(', ')}</p>
                {o.razorpayPaymentId && <p className="text-gray-500">Payment: {o.razorpayPaymentId}</p>}
              </div>
              <ul className="text-sm">
                {o.items.map((i, idx) => (
                  <li key={idx} className="flex justify-between"><span>{i.productName} × {i.quantity}</span><span>₹{i.unitPrice * i.quantity}</span></li>
                ))}
                <li className="mt-1 flex justify-between border-t pt-1 font-semibold"><span>Total</span><span>₹{o.totalAmount}</span></li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
