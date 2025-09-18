import React, { useState } from 'react';

/**
 * Dropdown para opciones del usuario (perfil, configuración, logout).
 */
export default function UserDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="dropdown" tabIndex="0" onBlur={() => setOpen(false)}>
      <button onClick={() => setOpen(!open)} className="btn btn-secondary dropdown-toggle">
        Usuario
      </button>
      {open && (
        <ul className="dropdown-menu show" style={{display: 'block'}}>
          <li><a href="/perfil" className="dropdown-item">Perfil</a></li>
          <li><a href="/configuracion" className="dropdown-item">Configuración</a></li>
          <li><hr className="dropdown-divider" /></li>
          <li><button className="dropdown-item">Cerrar sesión</button></li>
        </ul>
      )}
    </div>
  );
}
