import React from "react";
import PublicacionCard from "./PublicacionCard";

/**
 * Panel lateral de favoritos.
 * Props:
 * - open: bool
 * - onClose: fn
 * - items: array de publicaciones favoritas (pueden ser solo ids + lookup)
 * - onRemove: fn(id)
 */
export default function FavoritesPanel({ open = false, onClose, items = [], onRemove }) {
  return (
    <div
      role="complementary"
      aria-label="Panel de favoritos"
      style={{
        position: "fixed",
        top: 0,
        right: open ? 0 : -360,
        width: 360,
        height: "100vh",
        background: "#fff",
        borderLeft: "1px solid #e5e7eb",
        boxShadow: "0 2px 8px rgba(0,0,0,.1)",
        transition: "right .2s ease",
        zIndex: 50,
        padding: 12,
        overflowY: "auto"
      }}
    >
      <div className="d-flex align-items-center justify-content-between mb-2">
        <h5 className="m-0">Favoritos ({items.length})</h5>
        <button className="btn btn-sm btn-outline-secondary" onClick={onClose}>Cerrar</button>
      </div>

      {items.length === 0 && <p className="text-muted">No hay favoritos.</p>}

      <div className="vstack gap-2">
        {items.map((pub) => (
          <div key={pub._id} className="border rounded p-2">
            <div className="d-flex justify-content-between align-items-start">
              <strong style={{ fontSize: 14 }}>{pub.titulo}</strong>
              <button className="btn btn-sm btn-outline-danger" onClick={() => onRemove(pub._id)}>Quitar</button>
            </div>
            <div className="mt-2">
              <PublicacionCard publicacion={pub} favActive={true} onToggleFav={() => onRemove(pub._id)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
