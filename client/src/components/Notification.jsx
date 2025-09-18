import React, { useEffect } from 'react';

/**
 * Componente para mostrar notificaciones temporales.
 * @param {Object} props
 * @param {string} props.message - Mensaje a mostrar.
 * @param {function} props.onClose - Función para cerrar notificación.
 */
export default function Notification({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div style={{
      position: 'fixed',
      top: '1rem',
      right: '1rem',
      backgroundColor: '#2563EB',
      color: 'white',
      padding: '1rem',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
    }}>
      {message}
    </div>
  );
}
