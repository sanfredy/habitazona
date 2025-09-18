import { useCallback, useEffect, useState } from "react";

/**
 * Filtros con persistencia en localStorage.
 * - zona, tipo, minPrecio, maxPrecio
 */
const KEY = "pg_filtros_v1";

export default function useFiltrosBusqueda() {
  const [filtros, setFiltros] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || { zona:"", tipo:"", minPrecio:"", maxPrecio:"" };
    } catch {
      return { zona:"", tipo:"", minPrecio:"", maxPrecio:"" };
    }
  });

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(filtros)); } catch {}
  }, [filtros]);

  const setCampo = useCallback((k, v) => setFiltros(prev => ({ ...prev, [k]: v })), []);
  const reset = useCallback(() => setFiltros({ zona:"", tipo:"", minPrecio:"", maxPrecio:"" }), []);

  return { filtros, setCampo, reset };
}
