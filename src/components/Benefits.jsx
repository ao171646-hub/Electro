import { CreditCard, Headset, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import Reveal from './Reveal';
import { store } from '../config/store';

const icons = { headset: Headset, shield: ShieldCheck, truck: Truck, card: CreditCard, chat: MessageCircle };

export default function Benefits() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {store.benefits.map((b, i) => {
        const Icon = icons[b.icon];
        return (
          <li key={b.id}>
            <Reveal delay={i * 0.05} className="card h-full p-5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-electric">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold">{b.title}</h3>
              <p className="mt-1 text-sm text-slate-600">
                {b.confirmed && b.text ? b.text : 'Información por confirmar. Consulta con la tienda.'}
              </p>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
