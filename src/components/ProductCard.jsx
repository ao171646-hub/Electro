import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Scale, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLists } from '../context/ListsContext';
import { useUI } from '../context/UIContext';
import { availabilityInfo, formatPrice, promoInfo } from '../utils/format';

export function Availability({ value }) {
  const info = availabilityInfo[value] ?? availabilityInfo.agotado;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${info.text}`}>
      <span className={`size-2 rounded-full ${info.dot}`} aria-hidden="true" /> {info.label}
    </span>
  );
}

export default function ProductCard({ product }) {
  const { add } = useCart();
  const { isFavorite, toggleFavorite, isCompared, toggleCompare } = useLists();
  const { notify } = useUI();
  const promo = promoInfo[product.promo];
  const favorite = isFavorite(product.id);
  const compared = isCompared(product.id);
  const soldOut = product.availability === 'agotado';
  const url = `/producto/${product.slug}`;

  const addToCart = () => {
    add(product.id);
    notify(`${product.name} añadido al carrito`, { to: '/carrito', label: 'Ver' });
  };

  return (
    <motion.article whileHover={{ y: -4 }} className="card group flex h-full min-w-0 flex-col overflow-hidden transition-shadow hover:shadow-lift">
      <div className="relative">
        <Link to={url} tabIndex={-1} aria-hidden="true" className="block aspect-square overflow-hidden bg-slate-100">
          <img src={product.images[0]} alt={product.name} loading="lazy" decoding="async" width="600" height="600"
            className="size-full object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        {promo && <span className={`absolute left-2 top-2 max-w-[60%] rounded-full px-2.5 py-1 text-[11px] font-bold leading-tight ${promo.className}`}>{promo.label}</span>}
        <button type="button" onClick={() => toggleFavorite(product)} aria-pressed={favorite}
          aria-label={`Favorito: ${product.name}`} className="icon-btn absolute right-2 top-2 !rounded-full bg-white/90 shadow-soft">
          <Heart className={`size-5 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{product.brand}</p>
        <h3 className="mt-1 text-sm font-semibold leading-snug sm:text-base">
          <Link to={url} className="line-clamp-3 hover:text-electric sm:line-clamp-2">{product.name}</Link>
        </h3>
        <div className="mt-2"><Availability value={product.availability} /></div>
        <p className="mb-3 mt-auto pt-3 font-display text-lg font-bold sm:text-xl">{formatPrice(product.price)}</p>
        <button type="button" onClick={addToCart} disabled={soldOut} className="btn-primary w-full !px-2">
          <ShoppingCart className="size-4 shrink-0" aria-hidden="true" /> {soldOut ? 'Agotado' : 'Añadir'}
        </button>
        <div className="mt-2 flex gap-2">
          <Link to={url} className="btn-ghost flex-1 !px-2">Detalles</Link>
          <button type="button" onClick={() => toggleCompare(product)} aria-pressed={compared}
            aria-label={`Comparar ${product.name}`} title="Comparar"
            className={`btn-ghost !px-0 w-11 shrink-0 ${compared ? '!border-electric !bg-blue-50 !text-electric' : ''}`}>
            <Scale className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
