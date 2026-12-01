import { useAuth } from '../context/AuthContext';

export default function Hero() {
  const { isAuthenticated, username } = useAuth();
  return (
    <section className="bg-gradient-to-b from-[#065f46] to-[#064e3b] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-extrabold tracking-tight">
          {isAuthenticated ? `Welcome back, ${username}` : 'Bandaru Silks Admin Portal'}
        </h1>
        <p className="mt-2 text-emerald-100">
          Manage products, track customer orders and keep an eye on stock.
        </p>
      </div>
    </section>
  );
}
