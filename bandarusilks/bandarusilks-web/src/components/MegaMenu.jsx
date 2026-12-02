import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS } from '../data/menuData';
import ComingSoonImage from './ComingSoonImage';

/**
 * Pothys-style mega menu: a row of top-level links, each (except simple
 * links like "New Arrivals") revealing a full-width dropdown panel on hover
 * with multiple text-link columns plus two promotional images.
 */
export default function MegaMenu({ promoImages = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div
      className="relative hidden border-t border-gray-100 bg-white lg:block"
      onMouseLeave={() => setOpenIndex(null)}
    >
      <nav className="mx-auto flex max-w-6xl items-center gap-8 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-700">
        {MENU_ITEMS.map((item, i) => (
          <div key={item.label} onMouseEnter={() => setOpenIndex(item.columns ? i : null)}>
            {item.columns ? (
              <button
                type="button"
                className={`${item.highlight ? 'text-[#065f46] font-semibold' : ''} hover:text-[#065f46]`}
              >
                {item.label}
              </button>
            ) : (
              <Link to={item.link} className="hover:text-[#065f46]">
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </nav>

      {openIndex !== null && (
        <div className="absolute inset-x-0 top-full z-50 border-t border-gray-100 bg-white shadow-lg">
          <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8">
            <div className="flex flex-1 flex-wrap gap-8">
              {MENU_ITEMS[openIndex].columns.map((col) => (
                <div key={col.title} className="w-44 shrink-0">
                  <Link
                    to={`/shop?category=${col.categorySlug}`}
                    className="border-b border-gray-300 pb-1 text-sm font-semibold text-gray-800 hover:text-[#065f46]"
                  >
                    {col.title}
                  </Link>
                  <ul className="mt-3 space-y-2">
                    {col.links.map((label) => (
                      <li key={label}>
                        <Link
                          to={`/shop?category=${col.categorySlug}`}
                          className="text-sm text-gray-600 hover:text-[#065f46]"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex w-72 shrink-0 gap-4">
              {promoImages.slice(0, 2).map((p) => (
                <Link
                  key={p.slug}
                  to={`/products/${p.slug}`}
                  className="group relative block aspect-[4/5] w-1/2 overflow-hidden rounded-lg bg-gray-100"
                >
                  <ComingSoonImage className="transition group-hover:scale-105" />
                  <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-sm font-semibold text-white">
                    {p.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
