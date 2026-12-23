import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, MessageCircle, ShoppingCart } from 'lucide-react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import Overlay from './Overlay';
import { useCart } from '../context/CartContext';
import { useLists } from '../context/ListsContext';
import { store } from '../config/store';

const links = [
  ['/', 'Inicio'], ['/productos', 'Productos'], ['/categorias', 'Categorías'],
  ['/ofertas', 'Ofertas'], ['/nosotros', 'Nosotros'], ['/contacto', 'Contacto'],
];

function CountBadge({ n }) {
  if (!n) return null;
  return (
    <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-promo px-1 text-[11px] font-bold text-night">
      {n > 99 ? '99+' : n}
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { favorites } = useLists();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {store.demoMode && (
        <p className="bg-night px-4 py-1.5 text-center text-xs text-slate-200">
          <strong className="text-orange-300">Modo demostración:</strong> productos, marcas y precios son de ejemplo.
        </p>
      )}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-lg">
        <div className="container-page flex h-16 items-center gap-1 sm:gap-3 lg:h-20">
          <button type="button" className="icon-btn -ml-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Abrir menú" aria-expanded={open}>
            <Menu className="size-6" aria-hidden="true" />
          </button>
          <Link to="/" aria-label={`${store.name}, inicio`} className="mr-auto lg:mr-6"><Logo /></Link>
          <SearchBar className="hidden flex-1 md:block" />
          <Link to="/favoritos" className="icon-btn" aria-label={`Favoritos: ${favorites.length}`}>
            <Heart className="size-5" aria-hidden="true" /><CountBadge n={favorites.length} />
          </Link>
          <Link to="/carrito" className="icon-btn" aria-label={`Carrito: ${count} artículos`}>
            <ShoppingCart className="size-5" aria-hidden="true" /><CountBadge n={count} />
          </Link>
          <Link to="/contacto" className="btn-primary hidden !rounded-full sm:inline-flex">
            <MessageCircle className="size-4" aria-hidden="true" /> Contactar
          </Link>
        </div>
        <div className="container-page pb-3 md:hidden"><SearchBar /></div>
        <nav aria-label="Principal" className="container-page hidden lg:block">
          <ul className="flex gap-8 text-sm font-medium">
            {links.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={({ isActive }) =>
                  `block border-b-2 pb-3 transition ${isActive ? 'border-electric text-electric' : 'border-transparent text-slate-600 hover:text-night'}`}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <Overlay open={open} onClose={() => setOpen(false)} title="Menú" side="left">
        <nav aria-label="Menú móvil">
          <ul className="space-y-1">
            {links.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) =>
                  `flex min-h-12 items-center rounded-xl px-4 font-medium ${isActive ? 'bg-blue-50 text-electric' : 'hover:bg-slate-50'}`}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/contacto" onClick={() => setOpen(false)} className="btn-primary mt-6 w-full">Contactar con la tienda</Link>
      </Overlay>
    </>
  );
}
