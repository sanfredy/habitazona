import React from 'react';

function PublicacionCard({ publicacion }) {
  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(precio);
  };

  const obtenerIconoTipo = (tipo) => {
    switch(tipo) {
      case 'habitacion': return 'fas fa-bed';
      case 'apartaestudio': return 'fas fa-building';
      case 'apartamento': return 'fas fa-home';
      default: return 'fas fa-home';
    }
  };

  const abrirWhatsApp = () => {
    const mensaje = encodeURIComponent(
      `Hola! Me interesa la publicación: ${publicacion.titulo} en ${publicacion.zona} por ${formatearPrecio(publicacion.precio)}`
    );
    const telefono = publicacion.contacto.telefono.replace(/\D/g, '');
    window.open(`https://wa.me/57${telefono}?text=${mensaje}`, '_blank');
  };

  const enviarEmail = () => {
    const asunto = encodeURIComponent(`Consulta: ${publicacion.titulo}`);
    const cuerpo = encodeURIComponent(
      `Hola ${publicacion.contacto.nombre},\n\nMe interesa tu publicación "${publicacion.titulo}" en ${publicacion.zona}.\n\n¿Podrías darme más información?\n\nGracias!`
    );
    window.open(`mailto:${publicacion.contacto.email}?subject=${asunto}&body=${cuerpo}`);
  };

  return (
    <div className="card h-100 shadow-sm">
      {publicacion.destacado && (
        <div className="position-absolute top-0 start-0 z-index-1">
          <span className="badge bg-warning text-dark m-2">
            <i className="fas fa-star me-1"></i>
            Destacado
          </span>
        </div>
      )}

      {/* Imagen */}
      <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{height: '200px'}}>
        {publicacion.fotos && publicacion.fotos[0] ? (
          <img 
            src={publicacion.fotos[0]} 
            alt={publicacion.titulo}
            className="img-fluid rounded-top"
            style={{maxHeight: '100%', objectFit: 'cover'}}
          />
        ) : (
          <div className="text-muted text-center">
            <i className="fas fa-image" style={{fontSize: '3rem'}}></i>
            <p className="small mt-2">Sin imagen</p>
          </div>
        )}
      </div>

      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title text-truncate me-2">
            {publicacion.titulo}
          </h5>
          <span className="text-primary fw-bold">
            {formatearPrecio(publicacion.precio)}
          </span>
        </div>

        <div className="d-flex align-items-center mb-2 text-muted">
          <i className={`${obtenerIconoTipo(publicacion.tipo)} me-2`}></i>
          <span className="text-capitalize me-3">{publicacion.tipo}</span>
          <i className="fas fa-map-marker-alt me-1"></i>
          <span>{publicacion.zona}</span>
        </div>

        <p className="card-text text-muted small flex-grow-1">
          {publicacion.descripcion.length > 100 
            ? `${publicacion.descripcion.substring(0, 100)}...`
            : publicacion.descripcion
          }
        </p>

        <div className="mt-auto">
          <div className="d-flex gap-2">
            <button 
              onClick={abrirWhatsApp}
              className="btn btn-success btn-sm flex-fill"
            >
              <i className="fab fa-whatsapp me-1"></i>
              WhatsApp
            </button>
            {publicacion.contacto.email && (
              <button 
                onClick={enviarEmail}
                className="btn btn-outline-primary btn-sm flex-fill"
              >
                <i className="fas fa-envelope me-1"></i>
                Email
              </button>
            )}
          </div>
          
          <div className="text-muted text-center mt-2">
            <small>
              <i className="fas fa-user me-1"></i>
              {publicacion.contacto.nombre}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PublicacionCard;
