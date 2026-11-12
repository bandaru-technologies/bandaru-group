import { useState } from 'react';

const WHATSAPP_NUMBER = '77777';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', product: '', quantity: '', address: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // NOTE: there's no backend endpoint for orders yet, so submitting just
  // opens a prefilled WhatsApp chat. Swap this for a POST /api/orders call
  // once that endpoint exists.
  function handleSubmit(e) {
    e.preventDefault();
    const message = encodeURIComponent(
      `Order request:\nName: ${form.name}\nPhone: ${form.phone}\nProduct: ${form.product}\nQuantity: ${form.quantity}\nDelivery address: ${form.address}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  }

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h2 className="text-center text-3xl font-bold text-gray-900">Place an Order</h2>
      <p className="mt-2 text-center text-gray-500">We'll confirm your order and delivery over WhatsApp/call.</p>
      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <input
          name="name"
          required
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          className="rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />
        <input
          name="phone"
          required
          placeholder="Phone number"
          value={form.phone}
          onChange={handleChange}
          className="rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />
        <input
          name="product"
          required
          placeholder="Product (e.g. Kanchipuram Silk Saree)"
          value={form.product}
          onChange={handleChange}
          className="rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />
        <input
          name="quantity"
          required
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          className="rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />
        <textarea
          name="address"
          required
          placeholder="Delivery address"
          value={form.address}
          onChange={handleChange}
          rows={3}
          className="col-span-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />
        <button
          type="submit"
          className="col-span-full rounded-full bg-[#065f46] px-6 py-3 font-semibold text-white hover:bg-[#047857]"
        >
          Send via WhatsApp
        </button>
      </form>
    </section>
  );
}
