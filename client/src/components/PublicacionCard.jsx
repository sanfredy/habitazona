import React, { memo } from "react";
import FavoriteButton from "./FavoriteButton";

/**
 * Tarjeta de publicación memorizada con botón de favorito.
 * Props:
 * - publicacion: objeto
 * - favActive: boolean
 * - onToggleFav: fn
 */
function Card({ publicacion, favActive = false, onToggleFav }) {
  const { _id, titulo, precio, tipo, zona, descripcion } = publicacion || {};
  return (
    <div className="card h-100 shadow-sm" role="article" aria-label={`Publicación: ${titulo || "Sin título"}`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h6 className="card-title mb-1">{titulo || "Sin título"}</h6>
            <div className="text-muted" style={{ fontSize: 13 }}>
              {tipo || "N/D"} · {zona || "N/D"}
            </div>
          </div>
          <FavoriteButton active={favActive} onToggle={() => onToggleFav?.(_id)} />
        </div>

        <div className="fw-semibold my-2" style={{ color: "#2563EB" }}>
          {precio ? new Intl.NumberFormat("es-CO").format(precio) : 0} COP
        </div>
        <p className="card-text" style={{ fontSize: 13 }}>
          {descripcion || "Sin descripción"}
        </p>
      </div>
    </div>
  );
}

export default memo(Card);
