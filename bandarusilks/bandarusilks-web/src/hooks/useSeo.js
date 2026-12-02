import { useEffect } from 'react';

const SITE = 'Bandaru Silks';

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Sets the page title, description and Open Graph tags; optionally adds JSON-LD. */
export default function useSeo({ title, description, image, jsonLd }) {
  useEffect(() => {
    const full = title ? `${title} | ${SITE}` : `${SITE} — Silk Sarees & Textiles Online`;
    document.title = full;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', window.location.href);
    if (image) setMeta('property', 'og:image', image);

    let script;
    if (jsonLd) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => script?.remove();
  }, [title, description, image, JSON.stringify(jsonLd)]); // eslint-disable-line react-hooks/exhaustive-deps
}
