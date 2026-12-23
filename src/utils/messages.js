import { formatPrice } from './format';
import { store } from '../config/store';

export const productMessage = (name) =>
  `Hola, estoy interesado en el producto ${name} de ${store.name}. ¿Podrían darme más información?`;

export function orderMessage(lines, total) {
  const detail = lines.map(
    ({ product, qty }, i) =>
      `${i + 1}. ${product.name}\n   Cantidad: ${qty}\n   Precio unitario: ${formatPrice(product.price)}\n   Subtotal: ${formatPrice(product.price * qty)}`,
  );
  return [
    `Hola, quiero hacer este pedido en ${store.name}:`,
    '',
    ...detail,
    '',
    `TOTAL DEL PEDIDO: ${formatPrice(total)}`,
    ...(store.demoMode ? ['', '(Catálogo de demostración: precios de ejemplo)'] : []),
    '',
    '¿Me confirman disponibilidad?',
  ].join('\n');
}

export const whatsappUrl = (number, message) =>
  `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
