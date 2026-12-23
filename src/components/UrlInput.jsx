/**
 * Campo ligado a un parámetro de la URL. Guarda su propio texto para que el cursor
 * no salte, porque el router puede actualizar la URL con un pequeño retraso.
 */
import { useEffect, useRef, useState } from 'react';

export default function UrlInput({ value, onValue, ...props }) {
  const [text, setText] = useState(value);
  const ref = useRef(null);
  useEffect(() => {
    if (document.activeElement !== ref.current) setText(value);
  }, [value]);

  return <input {...props} ref={ref} value={text} onChange={(e) => { setText(e.target.value); onValue(e.target.value); }} />;
}
