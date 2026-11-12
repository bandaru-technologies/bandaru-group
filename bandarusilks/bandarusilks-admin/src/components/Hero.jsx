export default function Hero({ onNavigate }) {
  return (
    <section className="bg-gradient-to-b from-[#065f46] to-[#064e3b] px-6 py-20 text-center text-white">
      <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl">
        Bandaru Silks — Timeless Silk Sarees &amp; Textiles
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-50">
        Handpicked Kanchipuram, Banarasi &amp; designer silk sarees, cotton wear and festive
        collections. Quality fabric, authentic weaves, delivered to your doorstep.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={() => onNavigate('contact')}
          className="rounded-full bg-white px-6 py-3 font-semibold text-[#065f46] shadow hover:bg-emerald-50"
        >
          Order Now
        </button>
        <a
          href="tel:77777"
          className="rounded-full border border-white px-6 py-3 font-semibold hover:bg-white/10"
        >
          Call 77777
        </a>
      </div>
    </section>
  );
}
