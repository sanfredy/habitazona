import { useEffect } from "react";

/**
 * Hook de logging simple de rendimiento.
 * Registra en consola el tiempo de render de una sección.
 */
export default function usePerfLog(name, deps = []) {
  useEffect(() => {
    const start = performance.now();
    const t = setTimeout(() => {
      const end = performance.now();
      // eslint-disable-next-line no-console
      console.log(`[Perf] ${name}: ${(end - start).toFixed(1)}ms`);
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
