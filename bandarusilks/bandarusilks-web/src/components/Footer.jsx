import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#065f46] py-10 text-emerald-100">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">🧵 Bandaru Silks</h3>
          <p className="mt-2 text-sm">Handwoven silk sarees & textiles, delivered to your doorstep across India.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Shop</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link to="/shop">All Sarees</Link></li>
            <li><Link to="/shop?category=kanchipuram-silk">Kanchipuram Silk</Link></li>
            <li><Link to="/shop?category=banarasi-silk">Banarasi Silk</Link></li>
            <li><Link to="/shop?category=cotton-handloom">Cotton Handloom</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <p className="mt-2 text-sm">Call / WhatsApp: 77777</p>
          <p className="text-sm">Mon–Sat, 10am–7pm IST</p>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-emerald-200">
        © {new Date().getFullYear()} Bandaru Silks. All rights reserved.
      </p>
    </footer>
  );
}
