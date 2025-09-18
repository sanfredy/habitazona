import React, { memo, useMemo } from "react";
import { FixedSizeList as List } from "react-window";
import PublicacionCard from "./PublicacionCard";

/**
 * Lista virtualizada para cientos/miles de publicaciones.
 * Requiere: npm i react-window
 * Props:
 * - results: array de publicaciones
 * - rowHeight: alto de fila en px (default 148)
 */
function Row({ index, style, data }) {
  const pub = data[index];
  return (
    <div style={{ ...style, padding: 8 }}>
      <PublicacionCard publicacion={pub} />
    </div>
  );
}
const MemoRow = memo(Row);

export default function SearchResultsVirtual({ results = [], rowHeight = 148 }) {
  const list = Array.isArray(results) ? results : [];
  const itemData = useMemo(() => list, [list]);

  if (!list.length) {
    return <p className="text-center mt-4">No se encontraron resultados.</p>;
  }

  return (
    <div style={{ width: "100%", height: 500, border: "1px solid #e5e7eb", borderRadius: 8 }}>
      <List
        height={500}
        width={"100%"}
        itemCount={list.length}
        itemSize={rowHeight}
        itemData={itemData}
        overscanCount={6}
      >
        {MemoRow}
      </List>
    </div>
  );
}
