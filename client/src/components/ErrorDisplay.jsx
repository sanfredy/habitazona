import React from 'react';

/**
 * Componente para mostrar mensajes de error.
 * @param {Object} props
 * @param {string} props.message - Mensaje a mostrar.
 */
export default function ErrorDisplay({ message }) {
  return (
    <div style={{
      backgroundColor: '#F87171',
      color: 'white',
      padding: '1rem',
      borderRadius: '6px',
      marginBottom: '1rem'
    }}>
      <strong>Error:</strong> {message}
    </div>
  );
}
