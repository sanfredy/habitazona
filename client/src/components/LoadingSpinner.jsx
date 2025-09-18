import React from 'react';

/**
 * Componente spinner simple para mostrar carga mientras esperamos datos.
 */
export default function LoadingSpinner() {
  return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">Cargando...</span>
      </div>
    </div>
  );
}
