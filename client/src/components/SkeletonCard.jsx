import React from "react";

/**
 * Tarjeta esqueleto para estados de carga.
 * Uso: <SkeletonCard /> repetido mientras isLoading === true.
 */
export default function SkeletonCard() {
  return (
    <div className="card h-100 shadow-sm" aria-hidden="true">
      <div className="card-body">
        <div className="placeholder-glow mb-2">
          <span className="placeholder col-7"></span>
        </div>
        <div className="placeholder-glow mb-2">
          <span className="placeholder col-4"></span>
        </div>
        <div className="placeholder-glow mb-2">
          <span className="placeholder col-6"></span>
        </div>
        <div className="placeholder-glow">
          <span className="placeholder col-9"></span>
        </div>
      </div>
    </div>
  );
}
