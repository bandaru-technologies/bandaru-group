import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { statsApi } from '../api/client';

function Card({ label, value, tone = 'text-[#065f46]' }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
      <p className={`text-3xl font-extrabold ${tone}`}>{value ?? '…'}</p>
      <p className="mt-1 text-sm text-gray-600">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const { token, isAuthenticated } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    statsApi.get(token).then(setStats).catch((e) => setError(e.message));
  }, [token, isAuthenticated]);

  if (!isAuthenticated) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-4 text-2xl font-bold text-[#065f46]">Dashboard</h2>
      {error && <p className="mb-4 rounded bg-red-50 p-3 text-red-700">Could not load stats: {error}</p>}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <Card label="Total Orders" value={stats?.totalOrders} />
        <Card label="Today's Orders" value={stats?.todayOrders} />
        <Card label="Total Products" value={stats?.totalProducts} />
        <Card label="Total Users" value={stats?.totalUsers} />
        <Card label="Low Stock (< 5)" value={stats?.lowStockCount} tone="text-red-600" />
      </div>
      {stats?.lowStock?.length > 0 && (
        <ul className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm">
          {stats.lowStock.map((p) => (
            <li key={p.id} className="flex justify-between py-0.5">
              <span>{p.name}</span><span className="font-semibold text-red-700">{p.stockQuantity} left</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
