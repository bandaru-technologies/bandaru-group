import { useAuth } from '../context/AuthContext';

export default function Navbar({ onNavigate, page }) {
  const { isAuthenticated, username, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-[#065f46] text-white shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button onClick={() => onNavigate('home')} className="text-xl font-bold tracking-tight">
          🧵 Bandaru Silks
        </button>
        <div className="flex items-center gap-6 text-sm font-medium">
          <button onClick={() => onNavigate('home')} className={page === 'home' ? 'underline' : 'hover:underline'}>
            Home
          </button>
          <button onClick={() => onNavigate('contact')} className={page === 'contact' ? 'underline' : 'hover:underline'}>
            Order Now
          </button>
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-emerald-100">Hi, {username}</span>
              <button
                onClick={logout}
                className="rounded-full bg-white/10 px-4 py-1.5 hover:bg-white/20"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              className="rounded-full bg-white px-4 py-1.5 font-semibold text-[#065f46] hover:bg-emerald-50"
            >
              Admin Login
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
