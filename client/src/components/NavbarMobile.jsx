import React, { useState } from 'react';

/**
 * Navbar móvil con menú hamburguesa responsive.
 */
export default function NavbarMobile() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar bg-primary text-white p-3 d-lg-none">
      <div className="container-fluid d-flex justify-content-between">
        <div className="navbar-brand fw-bold">🏠 HABITAZONA</div>
        <button onClick={() => setOpen(!open)} className="btn btn-light">
          <i className="fas fa-bars"></i>
        </button>
      </div>
      {open && (
        <div className="bg-light text-dark p-3">
          <ul className="nav flex-column gap-2">
            <li><a href="#" className="nav-link">Inicio</a></li>
            <li><a href="#" className="nav-link">Buscar</a></li>
            <li><a href="#" className="nav-link">Publicar</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
