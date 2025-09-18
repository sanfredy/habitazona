import React, { useState, useEffect } from 'react';
import PublicacionCard from './PublicacionCard';
import { obtenerPublicaciones } from '../services/api';

/**
 * Página principal que muestra publicaciones recientes.
 */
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
    } catch (error) {
      console.error("Error cargando publicaciones:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row mb-5 text-center">
        <h1 className="display-4 fw-bold text-primary">🏠 Encuentra tu hogar ideal</h1>
        <p className="lead text-muted">Conectamos arrendadores con inquilinos en Bogotá y Cundinamarca</p>
        <div className="d-flex justify-content-center flex-wrap gap-2 mt-3">
          {["Suba", "Chapinero", "Chía", "Soacha", "+7 zonas más"].map((zona) => (
            <span key={zona} className="badge bg-secondary">📍 {zona}</span>
          ))}
        </div>
      </div>

      <h2 className="h4 fw-bold mb-4"><i className="fas fa-clock text-primary me-2"></i> Publicaciones Recientes</h2>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : publicaciones.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-home text-muted" style={{ fontSize: "4rem" }}></i>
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
