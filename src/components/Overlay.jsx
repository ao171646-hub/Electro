/** Panel modal accesible: menú móvil, filtros y vista previa de mensajes. */
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea';

export default function Overlay({ open, onClose, title, side, children }) {
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector(FOCUSABLE)?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') return close.current();
      if (e.key !== 'Tab') return;
      const nodes = [...panel.current.querySelectorAll(FOCUSABLE)];
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus?.();
    };
  }, [open]);

  const layout = {
    left: { wrap: 'justify-start', panel: 'h-full w-[86vw] max-w-sm', from: { x: '-100%' } },
    right: { wrap: 'justify-end', panel: 'h-full w-[86vw] max-w-sm', from: { x: '100%' } },
    center: { wrap: 'items-center justify-center p-4', panel: 'max-h-[90dvh] w-full max-w-md rounded-2xl', from: { opacity: 0, y: 20 } },
  }[side ?? 'center'];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed inset-0 z-50 flex ${layout.wrap}`}
          initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-night/60 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} aria-hidden="true"
          />
          <motion.div
            ref={panel} role="dialog" aria-modal="true" aria-label={title}
            className={`relative flex flex-col overflow-y-auto overscroll-contain bg-white shadow-lift ${layout.panel}`}
            initial={layout.from} animate={{ x: 0, y: 0, opacity: 1 }} exit={layout.from}
          >
            <div className="flex items-center justify-between border-b border-slate-100 py-2 pl-5 pr-2">
              <h2 className="text-lg font-bold">{title}</h2>
              <button type="button" onClick={onClose} className="icon-btn" aria-label="Cerrar">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
