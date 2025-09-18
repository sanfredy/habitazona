import React from "react";

/**
 * Barra de filtros para Búsqueda.
 * Props:
 * - zonas: string[]
 * - tipos: string[]
 * - filtros: { zona, tipo, minPrecio, maxPrecio }
 * - onChange: (k, v) => void
 * - onReset: () => void
 */
export default function FiltersBar({ zonas = [], tipos = [], filtros, onChange, onReset }) {
  const { zona, tipo, minPrecio, maxPrecio } = filtros || {};

  return (
    <div className="border rounded p-2 mb-2">
      <div className="row g-2 align-items-end">
        <div className="col-12 col-md-3">
          <label className="form-label">Zona</label>
          <select className="form-select" value={zona} onChange={(e) => onChange("zona", e.target.value)}>
            <option value="">Todas</option>
            {zonas.map(z => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>

        <div className="col-6 col-md-2">
          <label className="form-label">Tipo</label>
          <select className="form-select" value={tipo} onChange={(e) => onChange("tipo", e.target.value)}>
            <option value="">Todos</option>
            {tipos.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="col-6 col-md-2">
          <label className="form-label">Precio mín</label>
          <input type="number" className="form-control" placeholder="0" value={minPrecio} onChange={(e) => onChange("minPrecio", e.target.value)} />
        </div>

        <div className="col-6 col-md-2">
          <label className="form-label">Precio máx</label>
          <input type="number" className="form-control" placeholder="∞" value={maxPrecio} onChange={(e) => onChange("maxPrecio", e.target.value)} />
        </div>

        <div className="col-6 col-md-3 d-flex gap-2">
          <button className="btn btn-primary flex-fill" onClick={onReset}>Limpiar</button>
        </div>
      </div>

      {/* Chips activos */}
      <div className="mt-2 d-flex flex-wrap gap-2">
        {zona && <span className="badge bg-secondary">Zona: {zona}</span>}
        {tipo && <span className="badge bg-secondary">Tipo: {tipo}</span>}
        {minPrecio && <span className="badge bg-secondary">Mín: {Number(minPrecio).toLocaleString("es-CO")}</span>}
        {maxPrecio && <span className="badge bg-secondary">Máx: {Number(maxPrecio).toLocaleString("es-CO")}</span>}
      </div>
    </div>
  );
}
