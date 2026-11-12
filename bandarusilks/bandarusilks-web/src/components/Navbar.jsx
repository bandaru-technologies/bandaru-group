import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { catalogApi } from '../api/client';
import MegaMenu from './MegaMenu';

export default function Navbar() {
  const { isAuthenticated, username, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [promoImages, setPromoImages] = useState([]);

  useEffect(() => {
    catalogApi.featured().then(setPromoImages).catch(() => {});
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : '/shop');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#d7f0e2] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <Link to="/" className="shrink-0 text-xl font-bold text-[#065f46]">
          🧵 Bandaru Silks
        </Link>

        <form onSubmit={handleSearch} className="order-last flex w-full flex-1 gap-2 sm:order-none sm:w-auto">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search sarees, fabric, colour..."
            className="w-full rounded-full border border-gray-300 px-4 py-1.5 text-sm focus:border-[#065f46] focus:outline-none"
          />
          <button type="submit" className="rounded-full bg-[#065f46] px-4 py-1.5 text-sm font-semibold text-white">
            Search
          </button>
        </form>

        <nav className="ml-auto flex items-center gap-4 text-sm font-medium text-gray-700">
          <Link to="/shop" className="hidden hover:text-[#065f46] lg:inline">Shop All</Link>
          <Link to="/cart" className="relative hover:text-[#065f46]">
            Cart
            {itemCount > 0 && (
              <span className="absolute -right-3 -top-2 rounded-full bg-[#065f46] px-1.5 text-xs text-white">
                {itemCount}
              </span>
            )}
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/orders" className="hover:text-[#065f46]">My Orders</Link>
              <span className="hidden text-gray-400 sm:inline">Hi, {username}</span>
              <button onClick={logout} className="rounded-full border border-[#065f46] px-3 py-1 text-[#065f46]">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="rounded-full bg-[#065f46] px-4 py-1.5 text-white">
              Login
            </Link>
          )}
        </nav>
      </div>

      <MegaMenu promoImages={promoImages} />
    </header>
  );
}

