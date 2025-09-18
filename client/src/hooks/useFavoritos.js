import { useCallback, useEffect, useState } from "react";

/**
 * Hook de favoritos persistentes en localStorage.
 * - toggle(id): añade o quita
 * - isFav(id): boolean
 * - favoritos: Set con ids
 */
const KEY = "pg_favoritos_v1";

export default function useFavoritos() {
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(arr);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(Array.from(favoritos)));
    } catch {}
  }, [favoritos]);

  const toggle = useCallback((id) => {
    setFavoritos(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }, []);

  const isFav = useCallback((id) => favoritos.has(id), [favoritos]);

  return { favoritos, toggle, isFav, count: favoritos.size };
}
