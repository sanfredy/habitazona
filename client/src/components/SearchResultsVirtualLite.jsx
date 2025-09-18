import React, { useMemo, useRef, useState, useEffect } from "react";
import PublicacionCard from "./PublicacionCard";

/**
 * Virtualizador ligero sin librerías externas.
 * - Alto fijo por fila (rowHeight).
 * - Contenedor con altura fija (height).
 * - Renderiza solo los ítems visibles + buffer.
 *
 * Props:
 * - results: array de publicaciones
 * - rowHeight: alto por fila en px (default 148-164 según tu card)
 * - height: alto del contenedor (default 500)
 */
export default function SearchResultsVirtualLite({
  results = [],
  rowHeight = 164,
  height = 500
}) {
  const list = Array.isArray(results) ? results : [];
  const viewportRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);

  const totalHeight = list.length * rowHeight;
  const itemsPerScreen = Math.ceil(height / rowHeight);
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - 3); // buffer
  const endIndex = Math.min(list.length, startIndex + itemsPerScreen + 6);

  const visible = useMemo(() => list.slice(startIndex, endIndex), [list, startIndex, endIndex]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onScroll = () => setScrollTop(el.scrollTop);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  if (!list.length) return <p className="text-center mt-4">No se encontraron resultados.</p>;

  return (
    <div
      ref={viewportRef}
      style={{ height, overflowY: "auto", border: "1px solid #e5e7eb", borderRadius: 8 }}
    >
      <div style={{ position: "relative", height: totalHeight }}>
        {visible.map((pub, i) => {
          const index = startIndex + i;
          const top = index * rowHeight;
          return (
            <div
              key={pub?._id ?? index}
              style={{ position: "absolute", left: 0, right: 0, top, height: rowHeight, padding: 8 }}
            >
              <PublicacionCard publicacion={pub} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
