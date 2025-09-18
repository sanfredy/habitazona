import React from 'react';

/**
 * Navegación de migas de pan.
 * @param {Array} items - Array {nombre, url}
 */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb">
        {items.map((item, idx) => (
          <li 
            key={idx} 
            className={`breadcrumb-item${idx === items.length - 1 ? ' active' : ''}`} 
            aria-current={idx === items.length - 1 ? 'page' : undefined}
          >
            {idx === items.length - 1 ? item.nombre : <a href={item.url}>{item.nombre}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
