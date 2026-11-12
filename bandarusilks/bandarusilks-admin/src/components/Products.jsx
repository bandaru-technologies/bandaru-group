const PRODUCTS = [
  { name: 'Kanchipuram Silk Saree', price: '₹8,500 - ₹25,000', tag: 'Pure Silk' },
  { name: 'Banarasi Silk Saree', price: '₹6,000 - ₹18,000', tag: 'Handwoven' },
  { name: 'Designer Party Wear Saree', price: '₹3,500 - ₹9,000', tag: 'Festive' },
  { name: 'Cotton Handloom Saree', price: '₹1,200 - ₹3,000', tag: 'Daily Wear' },
  { name: 'Silk Blouse Material', price: '₹600 - ₹1,500', tag: 'Accessory' },
  { name: 'Wedding Collection Saree', price: '₹10,000 - ₹40,000', tag: 'Bridal' },
];

const WHATSAPP_NUMBER = '77777';

// NOTE: static placeholder catalog for now. Once the backend exposes a
// GET /api/products endpoint, swap this array for a fetch() call.
export default function Products() {
  function orderOnWhatsApp(productName) {
    const message = encodeURIComponent(`Hi, I'm interested in: ${productName}. Please share more details.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center text-3xl font-bold text-gray-900">Our Collection</h2>
      <p className="mt-2 text-center text-gray-500">Browse our sarees and textiles. Order directly via WhatsApp.</p>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {PRODUCTS.map((p) => (
          <div
            key={p.name}
            className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm"
          >
            <span className="mb-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#065f46]">
              {p.tag}
            </span>
            <p className="font-semibold text-gray-800">{p.name}</p>
            <p className="mt-1 text-lg font-bold text-[#065f46]">{p.price}</p>
            <button
              onClick={() => orderOnWhatsApp(p.name)}
              className="mt-4 rounded-full bg-[#065f46] px-5 py-2 text-sm font-semibold text-white hover:bg-[#047857]"
            >
              Order on WhatsApp
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
