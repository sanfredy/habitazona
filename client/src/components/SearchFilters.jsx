import React from 'react';

/**
 * Filtros para búsqueda de publicaciones.
 * @param {Array} zonas - Zonas disponibles para el filtro.
 * @param {function} onZonaChange - Callback zona seleccionada.
 */
export default function SearchFilters({ zonas, onZonaChange }) {
  return (
    <div className="mb-3 d-flex gap-3 flex-wrap">
      <select className="form-select" onChange={(e) => onZonaChange(e.target.value)}>
        <option value="">Todas las zonas</option>
        {zonas.map(zona => (
          <option key={zona} value={zona}>{zona}</option>
        ))}
      </select>
    </div>
  );
}
