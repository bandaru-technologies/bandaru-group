import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { catalogApi } from '../api/client';
import { useWishlist } from '../context/WishlistContext';
import MegaMenu from './MegaMenu';

export default function Navbar() {
  const { isAuthenticated, username, logout } = useAuth();
  const { itemCount } = useCart();
  const { count: wishCount } = useWishlist();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [promoImages, setPromoImages] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) { setSuggestions([]); return undefined; }
    const t = setTimeout(() => {
      catalogApi.products({ search: q, size: 5 }).then((d) => setSuggestions(d.content ?? [])).catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const close = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    catalogApi.featured().then(setPromoImages).catch(() => {});
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    setOpen(false);
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : '/shop');
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="bg-[#065f46] py-1.5 text-center text-xs tracking-wide text-emerald-50">
        Free shipping across India · Authentic handloom silks
      </div>
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link to="/" className="shrink-0 font-serif text-2xl font-semibold tracking-wide text-[#065f46]">
          Bandaru Silks
        </Link>

        <form ref={boxRef} onSubmit={handleSearch} className="relative mx-auto hidden max-w-md flex-1 sm:block">
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            type="text"
            placeholder="Search sarees, fabric, colour…"
            className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-4 pr-10 text-sm focus:border-[#065f46] focus:bg-white focus:outline-none"
          />
          <button type="submit" aria-label="Search" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#065f46]">
            🔍
          </button>
          {open && suggestions.length > 0 && (
            <ul className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-gray-100">
              {suggestions.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/products/${p.slug}`}
                    onClick={() => { setOpen(false); setQuery(''); }}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-stone-50"
                  >
                    <span className="h-12 w-10 shrink-0 overflow-hidden bg-stone-100">
                      {p.imageUrls?.[0] && <img src={p.imageUrls[0]} alt="" className="h-full w-full object-cover" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-gray-900">{p.name}</span>
                      <span className="text-xs text-gray-500">₹{Number(p.price).toLocaleString('en-IN')}</span>
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <button type="submit" className="w-full border-t px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-[#065f46] hover:bg-stone-50">
                  See all results for “{query}”
                </button>
              </li>
            </ul>
          )}
        </form>

        <nav className="ml-auto flex items-center gap-4 text-sm font-medium text-gray-700 sm:ml-0">
          {isAuthenticated ? (
            <>
              <Link to="/orders" className="hover:text-[#065f46]">My Orders</Link>
              <span className="hidden text-gray-400 md:inline">Hi, {username}</span>
              <button onClick={logout} className="hover:text-[#065f46]">Logout</button>
            </>
          ) : (
            <Link to="/login" className="hover:text-[#065f46]">Login</Link>
          )}
          <Link to="/wishlist" aria-label="Wishlist" className="relative hover:text-red-500">
            ♡
            {wishCount > 0 && <span className="ml-0.5 text-xs">{wishCount}</span>}
          </Link>
          <Link to="/cart" className="relative flex items-center gap-1 rounded-full bg-[#065f46] px-4 py-1.5 text-white">
            🛍 Cart
            {itemCount > 0 && (
              <span className="rounded-full bg-amber-400 px-1.5 text-xs font-bold text-[#065f46]">{itemCount}</span>
            )}
          </Link>
        </nav>
      </div>

      <form onSubmit={handleSearch} className="px-4 pb-3 sm:hidden">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder="Search sarees…"
          className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm focus:outline-none"
        />
      </form>

      <MegaMenu promoImages={promoImages} />
    </header>
  );
}
