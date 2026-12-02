import { Link } from 'react-router-dom';

const SHOP = [
  ['All Sarees', '/shop'],
  ['Kanchipuram Silk', '/shop?category=kanchipuram-silk'],
  ['Banarasi Silk', '/shop?category=banarasi-silk'],
  ['Cotton Handloom', '/shop?category=cotton-handloom'],
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#064e3b] text-emerald-100">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4">
        <div className="col-span-2">
          <h3 className="font-serif text-2xl font-semibold text-white">Bandaru Silks</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-emerald-200">
            Handwoven silk sarees and textiles, sourced directly from weavers and delivered across India.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-300">Shop</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {SHOP.map(([l, to]) => (
              <li key={l}><Link to={to} className="hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-300">Help</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/orders" className="hover:text-white">My Orders</Link></li>
            <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
            <li>Call / WhatsApp: 77777</li>
            <li>Mon–Sat, 10am–7pm IST</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-emerald-800 py-4 text-center text-xs text-emerald-300">
        © {new Date().getFullYear()} Bandaru Silks. All rights reserved.
      </div>
    </footer>
  );
}
