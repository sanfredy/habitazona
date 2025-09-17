import React from 'react';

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
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <button 
                className={`nav-link btn ${activeTab === 'home' ? 'active' : ''}`}
                onClick={() => setActiveTab('home')}
              >
                <i className="fas fa-home me-1"></i> Inicio
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link btn ${activeTab === 'buscar' ? 'active' : ''}`}
                onClick={() => setActiveTab('buscar')}
              >
                <i className="fas fa-search me-1"></i> Buscar
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link btn ${activeTab === 'publicar' ? 'active' : ''}`}
                onClick={() => setActiveTab('publicar')}
              >
                <i className="fas fa-plus me-1"></i> Publicar
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
