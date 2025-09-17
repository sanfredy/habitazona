import React, { useState, useEffect } from 'react';
import PublicacionCard from './PublicacionCard';
import { obtenerPublicaciones } from '../services/api';

function Home() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarPublicaciones();
  }, []);

  const cargarPublicaciones = async () => {
    try {
      setLoading(true);
      const data = await obtenerPublicaciones({ limit: 8 });
      setPublicaciones(data.publicaciones || []);
    } catch (err) {
      console.error('Error cargando publicaciones:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="row mb-5">
        <div className="col-lg-8 mx-auto text-center">
          <h1 className="display-4 fw-bold text-primary mb-3">
            🏠 Encuentra tu hogar ideal
          </h1>
          <p className="lead text-muted">
            Conectamos arrendadores con inquilinos en Bogotá y Cundinamarca
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            <span className="badge bg-secondary">📍 Suba</span>
            <span className="badge bg-secondary">📍 Chapinero</span>
            <span className="badge bg-secondary">📍 Chía</span>
            <span className="badge bg-secondary">📍 Soacha</span>
            <span className="badge bg-secondary">📍 +7 zonas más</span>
          </div>
        </div>
      </div>

      {/* Publicaciones Recientes */}
      <h2 className="h4 fw-bold mb-4">
        <i className="fas fa-clock text-primary me-2"></i>
        Publicaciones Recientes
      </h2>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : publicaciones.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-home text-muted" style={{fontSize: '4rem'}}></i>
          <h3 className="mt-3 text-muted">No hay publicaciones aún</h3>
          <p className="text-muted">¡Sé el primero en publicar!</p>
        </div>
      ) : (
        <div className="row">
          {publicaciones.map((publicacion) => (
            <div key={publicacion._id} className="col-md-6 col-lg-3 mb-4">
              <PublicacionCard publicacion={publicacion} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
