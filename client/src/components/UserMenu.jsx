import React, { useState } from 'react';

/**
 * Menú desplegable para usuario autenticado.
 */
export default function UserMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="dropdown" tabIndex={0} onBlur={() => setOpen(false)}>
      <button onClick={() => setOpen(!open)} className="btn btn-secondary dropdown-toggle">
        Usuario
      </button>
      {open && (
        <ul className="dropdown-menu show" style={{ display: 'block' }}>
          <li><a href="/profile" className="dropdown-item">Perfil</a></li>
          <li><a href="/settings" className="dropdown-item">Configuraciones</a></li>
          <li><hr className="dropdown-divider" /></li>
          <li><button className="dropdown-item">Cerrar sesión</button></li>
        </ul>
      )}
    </div>
  );
}
