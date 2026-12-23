import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { store } from '../config/store';

export default function WhatsAppButton() {
  const { sendWhatsApp } = useUI();
  const { pathname } = useLocation();
  // En el carrito ya hay un botón de pedido y el flotante taparía los totales.
  if (pathname === '/carrito') return null;

  return (
    <button
      type="button"
      onClick={() => sendWhatsApp(`Hola, quisiera información sobre los productos de ${store.name}.`)}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-30 flex size-14 items-center justify-center rounded-full bg-[#0f7a4a] text-white shadow-lift transition hover:scale-105"
      aria-label="Escribir por WhatsApp"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </button>
  );
}
