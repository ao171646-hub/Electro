/** Notificaciones y envío de mensajes (WhatsApp / correo). */
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Copy } from 'lucide-react';
import Overlay from '../components/Overlay';
import { store } from '../config/store';
import { whatsappUrl } from '../utils/messages';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState('');
  const timer = useRef();

  const notify = useCallback((text, link) => {
    clearTimeout(timer.current);
    setToast({ id: Date.now(), text, link });
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  /** Abre WhatsApp; si aún no hay número, muestra el mensaje para copiarlo. */
  const sendWhatsApp = useCallback((message) => {
    const number = store.contact.whatsapp;
    if (number) window.open(whatsappUrl(number, message), '_blank', 'noopener,noreferrer');
    else { setCopied(''); setDraft(message); }
  }, []);

  const value = useMemo(() => ({ notify, sendWhatsApp }), [notify, sendWhatsApp]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied('Mensaje copiado.');
    } catch {
      setCopied('No se pudo copiar. Selecciona el texto y cópialo manualmente.');
    }
  };

  return (
    <UIContext.Provider value={value}>
      {children}

      <Overlay open={draft !== null} onClose={() => setDraft(null)} title="Tu mensaje está listo">
        <p className="mb-3 text-sm text-slate-600">
          El número de WhatsApp de la tienda todavía no está configurado, así que no se ha enviado nada.
        </p>
        <textarea readOnly value={draft ?? ''} rows={10} aria-label="Mensaje" className="field py-3 font-mono !text-xs" />
        <button type="button" onClick={copy} className="btn-primary mt-3 w-full">
          <Copy className="size-4" aria-hidden="true" /> Copiar mensaje
        </button>
        <p role="status" className="mt-2 min-h-5 text-sm text-emerald-700">{copied}</p>
      </Overlay>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-24 z-[60] flex justify-center sm:bottom-6">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl bg-night px-4 py-3 text-sm text-white shadow-lift"
            >
              <CheckCircle2 className="size-5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{toast.text}</span>
              {toast.link && (
                <Link to={toast.link.to} className="shrink-0 font-semibold text-orange-300 underline">
                  {toast.link.label}
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </UIContext.Provider>
  );
}

export const useUI = () => useContext(UIContext);
