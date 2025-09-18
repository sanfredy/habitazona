import React from 'react';

/**
 * Componente modal reutilizable.
 * @param {boolean} isOpen
 * @param {function} onClose
 * @param {React.ReactNode} children
 */
export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
        justifyContent: 'center', alignItems: 'center', zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px' }}
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
