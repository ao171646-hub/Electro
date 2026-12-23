/**
 * Única puerta de acceso al catálogo. Para conectar un panel con base de datos,
 * sustituye el cuerpo de fetchCatalog() por una llamada a tu API, p. ej.:
 *   const res = await fetch('/api/products');
 *   if (!res.ok) throw new Error('No se pudo cargar el catálogo');
 *   return res.json();
 */
import { products } from '../data/products';

export async function fetchCatalog() {
  return products;
}
