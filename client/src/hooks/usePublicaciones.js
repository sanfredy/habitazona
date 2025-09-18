import { useEffect, useState, useCallback } from "react";
import { fetchPublicaciones } from "../services/mockApi";

/**
 * Hook para cargar publicaciones con filtros y paginación.
 * Maneja loading, error y datos.
 */
export default function usePublicaciones({ zona = "", page = 1, pageSize = 24 }) {
  const [state, setState] = useState({
    items: [],
    total: 0,
    loading: false,
    error: null
  });

  const load = useCallback(async () => {
    setState(s => ({ ...s, loading: true, error: null }));
    try {
      const res = await fetchPublicaciones({ zona, page, pageSize });
      setState({ items: res.items, total: res.total, loading: false, error: null });
    } catch (err) {
      setState(s => ({ ...s, loading: false, error: err?.message || "Error al cargar" }));
    }
  }, [zona, page, pageSize]);

  useEffect(() => { load(); }, [load]);

  return { ...state, reload: load };
}
