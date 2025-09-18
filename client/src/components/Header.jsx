import React from 'react';

/**
 * Componente header simple con título de la aplicación.
 */
export default function Header() {
  return (
    <header style={{
      height: '60px',
      backgroundColor: '#1E40AF',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      padding: '0 1rem',
      boxShadow: '0px 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h1>Habitazona</h1>
    </header>
  );
}
