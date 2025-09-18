import React, { useEffect, useRef, useState } from "react";

/**
 * AutoSizer simple: calcula alto disponible restando offsetTop al alto de la ventana.
 * Props:
 * - children(height: number): ReactNode
 * - minHeight: px mínimos
 */
export default function AutoSizerViewport({ children, minHeight = 360 }) {
  const ref = useRef(null);
  const [height, setHeight] = useState(minHeight);

  useEffect(() => {
    const calc = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const h = Math.max(minHeight, window.innerHeight - rect.top - 16); // 16px margen inferior
      setHeight(h);
    };
    calc();
    window.addEventListener("resize", calc);
    window.addEventListener("scroll", calc, { passive: true });
    return () => {
      window.removeEventListener("resize", calc);
      window.removeEventListener("scroll", calc);
    };
  }, [minHeight]);

  return (
    <div ref={ref}>
      {children(height)}
    </div>
  );
}
