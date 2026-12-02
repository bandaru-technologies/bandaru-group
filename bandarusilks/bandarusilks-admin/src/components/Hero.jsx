import { useAuth } from '../context/AuthContext';

export default function Hero() {
  const { isAuthenticated, username } = useAuth();
  return (
    <section className="border-b border-gray-200 bg-white px-6 py-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-600">Admin portal</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-gray-900">
          {isAuthenticated ? `Welcome back, ${username}` : 'Bandaru Silks Admin'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">Manage products, track customer orders and keep an eye on stock.</p>
      </div>
    </section>
  );
}
