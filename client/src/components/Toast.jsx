import React, { useEffect, useState } from 'react';

/**
 * Notificación tipo toast temporal.
 * @param {string} message - Mensaje a mostrar.
 */
export default function Toast({ message }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '1rem',
      right: '1rem',
      backgroundColor: '#212529',
      color: 'white',
      padding: '1rem',
      borderRadius: '5px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
    }}>
      {message}
    </div>
  );
}
