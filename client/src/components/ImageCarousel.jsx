import React, { useState } from 'react';

/**
 * Carrusel simple para mostrar imágenes.
 * @param {Object} props
 * @param {string[]} props.images - URLs de imágenes.
 */
export default function ImageCarousel({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="text-center text-muted" style={{ height: '200px', lineHeight: '200px' }}>
        Sin imágenes
      </div>
    );
  }

  const next = () => setActiveIndex((activeIndex + 1) % images.length);
  const prev = () => setActiveIndex((activeIndex - 1 + images.length) % images.length);

  return (
    <div className="image-carousel position-relative" style={{ maxWidth: '400px', margin: 'auto' }}>
      <img 
        src={images[activeIndex]} 
        alt={`Imagen ${activeIndex + 1}`} 
        className="img-fluid rounded" 
        style={{ maxHeight: '200px', objectFit: 'cover', width: '100%' }}
      />
      <button 
        onClick={prev}
        aria-label="Anterior"
        className="btn btn-light position-absolute top-50 start-0 translate-middle-y"
        style={{ opacity: 0.7 }}
      >
        ‹
      </button>
      <button 
        onClick={next}
        aria-label="Siguiente"
        className="btn btn-light position-absolute top-50 end-0 translate-middle-y"
        style={{ opacity: 0.7 }}
      >
        ›
      </button>
    </div>
  );
}
