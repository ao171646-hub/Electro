import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Loader2, MessageCircle, Minus, Plus, Scale, ShoppingCart } from 'lucide-react';
import Seo from '../components/Seo';
import ProductGrid from '../components/ProductGrid';
import { Availability } from '../components/ProductCard';
import NotFound from './NotFound';
import { getCategory } from '../data/categories';
import { useCatalog } from '../context/CatalogContext';
import { MAX_QTY, useCart } from '../context/CartContext';
import { useLists } from '../context/ListsContext';
import { useUI } from '../context/UIContext';
import { formatPrice, promoInfo } from '../utils/format';
import { productMessage } from '../utils/messages';
import { store } from '../config/store';

export default function ProductDetails() {
  const { slug } = useParams();
  const { products, loading } = useCatalog();
  const { add } = useCart();
  const { isFavorite, toggleFavorite, isCompared, toggleCompare } = useLists();
  const { notify, sendWhatsApp } = useUI();
  const [image, setImage] = useState(0);
  const [qty, setQty] = useState(1);
  useEffect(() => { setImage(0); setQty(1); }, [slug]);

  if (loading) return <div role="status" className="flex min-h-[60vh] items-center justify-center"><Loader2 className="size-8 animate-spin text-electric" aria-label="Cargando" /></div>;
  const product = products.find((p) => p.slug === slug);
  if (!product) return <NotFound />;

  const category = getCategory(product.category);
  const soldOut = product.availability === 'agotado';
  const promo = promoInfo[product.promo];
  const current = product.images[image] ?? product.images[0];
  const related = [
    ...products.filter((p) => p.category === product.category && p.id !== product.id),
    ...products.filter((p) => p.category !== product.category && p.brand === product.brand),
    ...products.filter((p) => p.category !== product.category && p.brand !== product.brand && p.featured),
  ].slice(0, 4);

  // Sin datos estructurados de producto en modo demo: no publicar precios ficticios.
  const jsonLd = store.demoMode ? undefined : {
    '@context': 'https://schema.org', '@type': 'Product',
    name: product.name, description: product.description, sku: product.model,
    brand: { '@type': 'Brand', name: product.brand },
    image: product.images.map((src) => new URL(src, window.location.origin).href),
    offers: {
      '@type': 'Offer', price: product.price, priceCurrency: store.currency,
      availability: `https://schema.org/${soldOut ? 'OutOfStock' : 'InStock'}`,
    },
  };

  return (
    <>
      <Seo title={product.name} description={product.description} jsonLd={jsonLd} />
      <div className="container-page pt-6">
        <nav aria-label="Ruta de navegación" className="mb-5 text-sm text-slate-500">
          <ol className="flex flex-wrap gap-x-2">
            <li><Link to="/" className="hover:text-electric">Inicio</Link> /</li>
            <li><Link to={`/categoria/${category.id}`} className="hover:text-electric">{category.short}</Link> /</li>
            <li aria-current="page" className="text-night">{product.model}</li>
          </ol>
        </nav>

        <article className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <section aria-label="Galería" className="min-w-0 self-start lg:sticky lg:top-36">
            <div className="card aspect-square overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img key={current} src={current} alt={`${product.name}, imagen ${image + 1}`} width="600" height="600"
                  className="size-full object-cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} />
              </AnimatePresence>
            </div>
            <div className="mt-3 flex gap-3">
              {product.images.map((src, i) => (
                <button key={src} type="button" onClick={() => setImage(i)} aria-label={`Ver imagen ${i + 1}`} aria-pressed={i === image}
                  className={`size-20 overflow-hidden rounded-xl border-2 ${i === image ? 'border-electric' : 'border-transparent'}`}>
                  <img src={src} alt="" loading="lazy" className="size-full object-cover" />
                </button>
              ))}
            </div>
          </section>

          <div className="min-w-0">
            {promo && <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${promo.className}`}>{promo.label}</span>}
            <p className="eyebrow mt-3">{product.brand}</p>
            <h1 className="mt-1 text-2xl font-bold sm:text-4xl">{product.name}</h1>
            <p className="mt-2 text-sm text-slate-500">Modelo: {product.model}</p>
            <p className="mt-5 font-display text-3xl font-bold">{formatPrice(product.price)}</p>
            <div className="mt-2"><Availability value={product.availability} /></div>
            <p className="mt-5 text-slate-600">{product.description}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex items-center rounded-xl border border-slate-300 bg-white" role="group" aria-label="Cantidad">
                <button type="button" className="icon-btn" onClick={() => setQty((n) => Math.max(1, n - 1))} disabled={qty <= 1} aria-label="Disminuir cantidad"><Minus className="size-4" /></button>
                <output className="w-8 text-center font-semibold">{qty}</output>
                <button type="button" className="icon-btn" onClick={() => setQty((n) => Math.min(MAX_QTY, n + 1))} disabled={qty >= MAX_QTY} aria-label="Aumentar cantidad"><Plus className="size-4" /></button>
              </div>
              <button type="button" className="btn-primary flex-1" disabled={soldOut}
                onClick={() => { add(product.id, qty); notify('Añadido al carrito', { to: '/carrito', label: 'Ver carrito' }); }}>
                <ShoppingCart className="size-4" aria-hidden="true" /> {soldOut ? 'Agotado' : 'Añadir al carrito'}
              </button>
            </div>
            <button type="button" className="btn-whatsapp mt-3 w-full" onClick={() => sendWhatsApp(productMessage(product.name))}>
              <MessageCircle className="size-5" aria-hidden="true" /> Consultar por WhatsApp
            </button>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button type="button" className="btn-ghost" aria-pressed={isFavorite(product.id)} onClick={() => toggleFavorite(product)}>
                <Heart className={`size-4 ${isFavorite(product.id) ? 'fill-rose-500 text-rose-500' : ''}`} aria-hidden="true" /> Favorito
              </button>
              <button type="button" className="btn-ghost" aria-pressed={isCompared(product.id)} onClick={() => toggleCompare(product)}>
                <Scale className="size-4" aria-hidden="true" /> {isCompared(product.id) ? 'En comparador' : 'Comparar'}
              </button>
            </div>

            <section className="card mt-8 overflow-hidden">
              <h2 className="px-5 pt-5 text-lg font-bold">Características técnicas</h2>
              <dl className="mt-3">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-2 gap-3 px-5 py-3 text-sm odd:bg-slate-50">
                    <dt className="text-slate-500">{key}</dt><dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </article>

        <section className="pt-16">
          <h2 className="mb-6 text-2xl font-bold">Productos relacionados</h2>
          <ProductGrid products={related} />
        </section>
      </div>
    </>
  );
}
