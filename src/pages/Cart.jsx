import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, Trash2 } from 'lucide-react';
import Seo from '../components/Seo';
import Overlay from '../components/Overlay';
import PageHeader, { EmptyState } from '../components/PageHeader';
import { MAX_QTY, useCart } from '../context/CartContext';
import { useCatalog } from '../context/CatalogContext';
import { useUI } from '../context/UIContext';
import { formatPrice } from '../utils/format';
import { orderMessage } from '../utils/messages';

export default function Cart() {
  const { lines, count, total, setQty, remove, clear } = useCart();
  const { loading } = useCatalog();
  const { sendWhatsApp } = useUI();
  const [confirming, setConfirming] = useState(false);

  return (
    <>
      <Seo title="Carrito" description="Revisa tu pedido y envíalo por WhatsApp." noindex />
      <PageHeader eyebrow="Tu pedido" title="Carrito de compras" />
      <div className="container-page">
        {loading ? <p role="status">Cargando…</p> : lines.length === 0 ? (
          <EmptyState title="Tu carrito está vacío" text="Explora el catálogo y añade los productos que te interesen.">
            <Link to="/productos" className="btn-primary">Explorar productos</Link>
          </EmptyState>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
            <ul className="min-w-0 space-y-3">
              <AnimatePresence initial={false}>
                {lines.map(({ product, qty }) => (
                  <motion.li key={product.id} layout exit={{ opacity: 0, x: -24 }} className="card flex gap-3 p-3 sm:gap-4 sm:p-4">
                    <Link to={`/producto/${product.slug}`} className="shrink-0">
                      <img src={product.images[0]} alt={product.name} className="size-20 rounded-xl object-cover sm:size-28" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start gap-2">
                        <h2 className="min-w-0 flex-1 text-sm font-semibold sm:text-base">
                          <Link to={`/producto/${product.slug}`} className="hover:text-electric">{product.name}</Link>
                        </h2>
                        <button type="button" className="icon-btn -mr-2 -mt-2 text-slate-500" onClick={() => remove(product.id)} aria-label={`Eliminar ${product.name}`}>
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm text-slate-500">{formatPrice(product.price)} c/u</p>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center rounded-xl border border-slate-300" role="group" aria-label={`Cantidad de ${product.name}`}>
                          <button type="button" className="icon-btn" onClick={() => setQty(product.id, qty - 1)} disabled={qty <= 1} aria-label="Disminuir"><Minus className="size-4" /></button>
                          <output className="w-8 text-center font-semibold">{qty}</output>
                          <button type="button" className="icon-btn" onClick={() => setQty(product.id, qty + 1)} disabled={qty >= MAX_QTY} aria-label="Aumentar"><Plus className="size-4" /></button>
                        </div>
                        <p className="font-bold"><span className="sr-only">Subtotal: </span>{formatPrice(product.price * qty)}</p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <aside className="card self-start p-5 lg:sticky lg:top-36">
              <h2 className="text-lg font-bold">Resumen</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><dt>Artículos</dt><dd>{count}</dd></div>
                <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(total)}</dd></div>
                <div className="flex items-baseline justify-between border-t border-slate-200 pt-3 text-base font-bold">
                  <dt>Total</dt><dd className="font-display text-2xl" data-testid="total">{formatPrice(total)}</dd>
                </div>
              </dl>
              <button type="button" className="btn-whatsapp mt-5 w-full" onClick={() => sendWhatsApp(orderMessage(lines, total))}>
                <MessageCircle className="size-5" aria-hidden="true" /> Enviar pedido por WhatsApp
              </button>
              <p className="mt-3 text-xs text-slate-500">No se realiza ningún cobro en esta web. Entrega, pago y disponibilidad se acuerdan con la tienda.</p>
              <button type="button" className="mt-3 min-h-11 w-full text-sm font-semibold text-rose-600" onClick={() => setConfirming(true)}>Vaciar carrito</button>
            </aside>
          </div>
        )}
      </div>
      <Overlay open={confirming} onClose={() => setConfirming(false)} title="¿Vaciar el carrito?">
        <p className="text-sm text-slate-600">Se quitarán todos los productos.</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" className="btn-ghost" onClick={() => setConfirming(false)}>Cancelar</button>
          <button type="button" className="btn bg-rose-600 text-white" onClick={() => { clear(); setConfirming(false); }}>Sí, vaciar</button>
        </div>
      </Overlay>
    </>
  );
}
