import { useState } from 'react';
import { AtSign, Clock, Mail, MapPin, MessageCircle, Phone, ThumbsUp } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import { useUI } from '../context/UIContext';
import { store } from '../config/store';

const { contact } = store;
const channels = [
  { label: 'WhatsApp', Icon: MessageCircle, value: contact.whatsapp && `+${contact.whatsapp}`, href: contact.whatsapp && `https://wa.me/${contact.whatsapp}` },
  { label: 'Teléfono', Icon: Phone, value: contact.phone, href: contact.phone && `tel:${contact.phone.replace(/\s/g, '')}` },
  { label: 'Correo electrónico', Icon: Mail, value: contact.email, href: contact.email && `mailto:${contact.email}` },
  { label: 'Dirección', Icon: MapPin, value: contact.address, href: contact.address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}` },
  { label: 'Horarios', Icon: Clock, value: contact.hours },
  { label: 'Facebook', Icon: ThumbsUp, value: contact.facebook && 'Visitar página', href: contact.facebook },
  { label: 'Instagram', Icon: AtSign, value: contact.instagram && 'Ver perfil', href: contact.instagram },
];

export default function Contact() {
  const { sendWhatsApp } = useUI();
  const [form, setForm] = useState({ name: '', message: '' });
  const bind = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const submit = (e) => {
    e.preventDefault();
    sendWhatsApp(`Hola, soy ${form.name.trim()}. ${form.message.trim()}`);
  };

  return (
    <>
      <Seo title="Contacto" description={`Contacta con ${store.name} por WhatsApp, teléfono o redes sociales.`} />
      <PageHeader eyebrow="Contacto" title="Estamos para ayudarte">Escríbenos para consultar un producto o preparar tu compra.</PageHeader>
      <div className="container-page grid gap-6 lg:grid-cols-2">
        <ul className="grid content-start gap-3 sm:grid-cols-2">
          {channels.map(({ label, Icon, value, href }) => (
            <li key={label} className="card flex gap-3 p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-electric"><Icon className="size-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold">{label}</h2>
                {value && href ? (
                  <a href={href} className="break-words text-sm text-electric underline" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{value}</a>
                ) : (
                  <p className="break-words text-sm text-slate-500">{value || 'Por configurar'}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} className="card space-y-4 p-5 sm:p-7">
          <h2 className="text-xl font-bold">Envíanos un mensaje</h2>
          <label className="block text-sm font-medium">Tu nombre
            <input required pattern=".*\S.*" autoComplete="name" className="field mt-1" {...bind('name')} />
          </label>
          <label className="block text-sm font-medium">¿En qué podemos ayudarte?
            <textarea required rows={5} className="field mt-1 py-3" {...bind('message')} />
          </label>
          <button type="submit" className="btn-whatsapp w-full"><MessageCircle className="size-5" aria-hidden="true" /> Continuar por WhatsApp</button>
          <p className="text-xs text-slate-500">Esta web no almacena tus datos.</p>
        </form>
      </div>
    </>
  );
}
