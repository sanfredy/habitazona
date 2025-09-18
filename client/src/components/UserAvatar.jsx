import React from 'react';

/**
 * Componente para mostrar la imagen del avatar del usuario.
 * @param {string} url - URL de la imagen.
 * @param {string} alt - Texto alternativo.
 */
export default function UserAvatar({ url, alt = 'Avatar de usuario' }) {
  return (
    <img 
      src={url} 
      alt={alt} 
      style={{ width: '50px', height: '50px', borderRadius: '50%' }} 
    />
  );
}
