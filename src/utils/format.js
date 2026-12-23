import { store } from '../config/store';

const money = new Intl.NumberFormat(store.locale, { style: 'currency', currency: store.currency });

export const formatPrice = (value) => money.format(value);

/** Minúsculas y sin tildes, para que "electrica" encuentre "eléctrica". */
export const normalize = (text) =>
  String(text).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export const availabilityInfo = {
  disponible: { label: 'Disponible', dot: 'bg-emerald-500', text: 'text-emerald-700' },
  pocas: { label: 'Pocas unidades', dot: 'bg-amber-500', text: 'text-amber-700' },
  agotado: { label: 'Agotado', dot: 'bg-slate-400', text: 'text-slate-500' },
};

export const promoInfo = {
  oferta: { label: 'Oferta de ejemplo', className: 'bg-promo text-night' },
  nuevo: { label: 'Nuevo (demo)', className: 'bg-electric text-white' },
  destacado: { label: 'Destacado', className: 'bg-night text-white' },
};
