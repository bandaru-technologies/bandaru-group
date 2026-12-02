import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { statsApi } from '../api/client';

function Card({ label, value, icon, tone = 'text-gray-900', bg = 'bg-emerald-50' }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
      <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${bg}`}>{icon}</span>
      <div>
        <p className={`text-3xl font-semibold ${tone}`}>{value ?? '…'}</p>
        <p className="text-xs font-medium uppercase tracking-wider text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function SalesChart({ data }) {
  const max = Math.max(1, ...data.map((d) => Number(d.revenue)));
  return (
    <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Revenue — last {data.length} days</p>
      <div className="flex h-44 items-end gap-2">
        {data.map((d) => (
          <div key={d.date} className="group flex h-full flex-1 flex-col items-center justify-end" title={`${d.date}: ₹${d.revenue} (${d.orders} orders)`}>
            <span className="mb-1 hidden text-[10px] text-gray-600 group-hover:block">₹{d.revenue}</span>
            <div className="w-full rounded-t bg-[#065f46]/80 group-hover:bg-[#065f46]" style={{ height: `${(Number(d.revenue) / max) * 100}%`, minHeight: d.revenue > 0 ? 4 : 1 }} />
            <span className="mt-1 text-[10px] text-gray-400">{d.date.slice(8)}</span>
          </div>
        ))}
      </div>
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
      <h2 className="mb-5 font-serif text-2xl font-semibold text-gray-900">Overview</h2>
      {error && <p className="mb-4 rounded bg-red-50 p-3 text-red-700">Could not load stats: {error}</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card icon="📦" label="Total orders" value={stats?.totalOrders} />
        <Card icon="🗓️" bg="bg-amber-50" label="Today's orders" value={stats?.todayOrders} />
        <Card icon="🧵" bg="bg-sky-50" label="Total products" value={stats?.totalProducts} />
        <Card icon="👥" bg="bg-violet-50" label="Total users" value={stats?.totalUsers} />
        <Card icon="💰" bg="bg-green-50" label="Total revenue" value={stats && `₹${Number(stats.totalRevenue ?? 0).toLocaleString('en-IN')}`} />
        <Card icon="📈" bg="bg-orange-50" label="Today's revenue" value={stats && `₹${Number(stats.todayRevenue ?? 0).toLocaleString('en-IN')}`} />
        <Card icon="⚠️" bg="bg-red-50" label="Low stock (< 5)" value={stats?.lowStockCount} tone="text-red-600" />
      </div>
      {stats?.dailySales?.length > 0 && <SalesChart data={stats.dailySales} />}
      {stats?.lowStock?.length > 0 && (
        <ul className="mt-6 rounded-2xl bg-white p-5 text-sm shadow-sm ring-1 ring-red-100"><p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-600">Running low</p>
          {stats.lowStock.map((p) => (
            <li key={p.id} className="flex justify-between border-t border-gray-100 py-1.5 first:border-0">
              <span>{p.name}</span><span className="font-semibold text-red-700">{p.stockQuantity} left</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
