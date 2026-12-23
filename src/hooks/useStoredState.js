import { useCallback, useEffect, useState } from 'react';

/** useState persistido en localStorage, tolerante a datos corruptos y sincronizado entre pestañas. */
export function useStoredState(key, initial, isValid) {
  const read = () => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(key));
      return isValid(parsed) ? parsed : initial;
    } catch {
      return initial;
    }
  };
  const [value, setValue] = useState(read);

  const update = useCallback((next) => {
    setValue((prev) => {
      const result = typeof next === 'function' ? next(prev) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(result));
      } catch {
        /* Modo privado o almacenamiento lleno: se mantiene en memoria. */
      }
      return result;
    });
  }, [key]);

  useEffect(() => {
    const sync = (event) => { if (event.key === key || event.key === null) setValue(read()); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return [value, update];
}
