import React from 'react';

/**
 * Botón reutilizable con estilos personalizables.
 * 
 * @param {Object} props  
 * @param {React.ReactNode} props.children - Contenido del botón.
 * @param {function} props.onClick - Acción al hacer click.
 * @param {Object} props.style - Estilos adicionales opcionales.
 */
export default function Button({ children, onClick, style = {} }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        backgroundColor: '#2563EB',
        color: 'white',
        border: 'none',
        padding: '0.6rem 1.2rem',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: '600',
        ...style
      }}
    >
      {children}
    </button>
  );
}
