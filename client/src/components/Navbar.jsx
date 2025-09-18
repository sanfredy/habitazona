import React from 'react';

/**
 * Barra de navegación principal con manejo de pestañas y responsividad.
 * Props:
 * - activeTab (string): pestaña activa actual.
 * - setActiveTab (func): función para cambiar pestaña activa.
 */
function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          🏠 HABITAZONA
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {["home", "buscar", "publicar"].map((tab) => (
              <li key={tab} className="nav-item">
                <button
                  className={`nav-link btn ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  <i className={`fas fa-${tab === "home" ? "home" : tab === "buscar" ? "search" : "plus"} me-1`}></i>
                  {tab === "home" ? "Inicio" : tab === "buscar" ? "Buscar" : "Publicar"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
