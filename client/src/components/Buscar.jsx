import React, { useState, useEffect } from 'react';
import PublicacionCard from './PublicacionCard';
import { obtenerPublicaciones } from '../services/api';

function Buscar() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filtros, setFiltros] = useState({
    zona: '',
    tipo: '',
    precioMin: '',
    precioMax: ''
  });

  const zonas = [
    'Suba', 'Chapinero', 'Teusaquillo', 'Engativá', 'Kennedy',
    'Soacha', 'Chía', 'Mosquera', 'Funza', 'Facatativá', 'Zipaquirá'
  ];

  const tipos = [
    { valor: 'habitacion', etiqueta: 'Habitación' },
    { valor: 'apartaestudio', etiqueta: 'Apartaestudio' },
    { valor: 'apartamento', etiqueta: 'Apartamento' }
  ];

  useEffect(() => {
    buscarPublicaciones();
  }, []);

  const buscarPublicaciones = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filtros.zona) params.zona = filtros.zona;
      if (filtros.tipo) params.tipo = filtros.tipo;
      if (filtros.precioMin) params.precioMin = filtros.precioMin;
      if (filtros.precioMax) params.precioMax = filtros.precioMax;

      const data = await obtenerPublicaciones(params);
      setPublicaciones(data.publicaciones || []);
    } catch (error) {
      console.error('Error buscando:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  return (
    <div className="container py-4">
      <h2 className="h4 fw-bold mb-4">
        <i className="fas fa-search text-primary me-2"></i>
        Buscar Publicaciones
      </h2>

      {/* Filtros */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label fw-bold">Zona</label>
              <select 
                className="form-select"
                value={filtros.zona}
                onChange={(e) => handleFiltroChange('zona', e.target.value)}
              >
                <option value="">Todas las zonas</option>
                {zonas.map(zona => (
                  <option key={zona} value={zona}>{zona}</option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Tipo</label>
              <select 
                className="form-select"
                value={filtros.tipo}
                onChange={(e) => handleFiltroChange('tipo', e.target.value)}
              >
                <option value="">Todos los tipos</option>
                {tipos.map(tipo => (
                  <option key={tipo.valor} value={tipo.valor}>
                    {tipo.etiqueta}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-2">
              <label className="form-label fw-bold">Precio mín</label>
              <input 
                type="number"
                className="form-control"
                placeholder="300000"
                value={filtros.precioMin}
                onChange={(e) => handleFiltroChange('precioMin', e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <label className="form-label fw-bold">Precio máx</label>
              <input 
                type="number"
                className="form-control"
                placeholder="800000"
                value={filtros.precioMax}
                onChange={(e) => handleFiltroChange('precioMax', e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <label className="form-label">&nbsp;</label>
              <div className="d-grid">
                <button 
                  onClick={buscarPublicaciones}
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm me-1"></span>
                  ) : (
                    <i className="fas fa-search me-1"></i>
                  )}
                  Buscar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <h5 className="mb-3">
        {loading ? 'Buscando...' : `${publicaciones.length} resultado(s) encontrado(s)`}
      </h5>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : publicaciones.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-search text-muted" style={{fontSize: '4rem'}}></i>
          <h4 className="mt-3 text-muted">No se encontraron publicaciones</h4>
          <p className="text-muted">Prueba ajustando los filtros</p>
        </div>
      ) : (
        <div className="row">
          {publicaciones.map((publicacion) => (
            <div key={publicacion._id} className="col-md-6 col-lg-4 mb-4">
              <PublicacionCard publicacion={publicacion} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Buscar;
