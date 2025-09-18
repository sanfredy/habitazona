import React from 'react';

/**
 * Spinner grande genérico para pantalla de carga.
 */
export default function Loader() {
  return (
    <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
      <span className="visually-hidden">Cargando...</span>
    </div>
  );
}
