/** Actualiza título, descripción, canonical, Open Graph y datos estructurados por página. */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { store } from '../config/store';

function upsert(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) el = document.head.appendChild(document.createElement(tag));
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

export default function Seo({ title, description, image = '/og-image.png', noindex = false, jsonLd }) {
  const { pathname } = useLocation();
  const data = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const full = title ? `${title} | ${store.name}` : `${store.name} | ${store.slogan}`;
    const url = window.location.origin + pathname;
    document.title = full;
    const meta = (attr, name, content) => upsert(`meta[${attr}="${name}"]`, 'meta', { [attr]: name, content });
    meta('name', 'description', description);
    meta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    meta('property', 'og:title', full);
    meta('property', 'og:description', description);
    meta('property', 'og:url', url);
    meta('property', 'og:image', new URL(image, window.location.origin).href);
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });

    if (!data) return undefined;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = data;
    document.head.appendChild(script);
    return () => script.remove();
  }, [title, description, image, noindex, data, pathname]);

  return null;
}
