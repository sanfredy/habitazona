import React from 'react';

/**
 * Spinner pequeño para carga puntual.
 */
export default function SpinnerSmall() {
  return (
    <div className="spinner-border spinner-border-sm text-primary" role="status">
      <span className="visually-hidden">Cargando...</span>
    </div>
  );
}
