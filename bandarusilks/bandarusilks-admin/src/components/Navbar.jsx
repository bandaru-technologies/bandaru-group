import { useAuth } from '../context/AuthContext';

const LINKS = [
  { id: 'home', label: 'Dashboard', icon: '📊' },
  { id: 'manage', label: 'Products', icon: '🧵' },
  { id: 'orders', label: 'Orders', icon: '📦' },
];

export default function Navbar({ onNavigate, page }) {
  const { isAuthenticated, username, logout } = useAuth();

  const linkClass = (id) =>
    `flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
      page === id ? 'bg-white text-[#065f46] shadow' : 'text-emerald-50 hover:bg-white/15'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#064e3b] to-[#065f46] text-white shadow-lg">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2">
          <span className="text-2xl">🧵</span>
          <span className="text-xl font-bold tracking-tight">Bandaru Silks</span>
          <span className="rounded bg-amber-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-950">
            Admin
          </span>
        </button>
        <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {isAuthenticated &&
            LINKS.map((l) => (
              <button key={l.id} onClick={() => onNavigate(l.id)} className={linkClass(l.id)}>
                <span>{l.icon}</span>
                {l.label}
              </button>
            ))}
          {isAuthenticated ? (
            <div className="ml-2 flex items-center gap-3 border-l border-white/20 pl-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 font-bold uppercase text-emerald-950">
                {username?.[0]}
              </span>
              <span className="text-emerald-50">{username}</span>
              <button onClick={logout} className="rounded-full bg-white/10 px-4 py-1.5 hover:bg-white/20">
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
