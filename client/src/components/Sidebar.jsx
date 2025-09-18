import React from 'react';

/**
 * Barra lateral para navegación y acceso rápido.
 */
export default function Sidebar() {
  return (
    <aside style={{width: '250px', background: '#f8f9fa', padding: '1rem'}}>
      <h4>Menú</h4>
      <ul className="list-unstyled">
        <li><a href="#perfil">Perfil</a></li>
        <li><a href="#publicaciones">Publicaciones</a></li>
        <li><a href="#alertas">Alertas</a></li>
      </ul>
    </aside>
  );
}
