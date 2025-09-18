import React from 'react';

/**
 * Enlace para navegación estilizada y activa.
 * @param {string} to - Ruta destino.
 * @param {string} children - Texto/enlace.
 * @param {boolean} active - Si está activa la ruta.
 */
export default function NavLink({ to, children, active }) {
  return (
    <a
      href={to}
      style={{ color: active ? '#2563EB' : 'inherit', fontWeight: active ? 'bold' : 'normal' }}
    >
      {children}
    </a>
  );
}
