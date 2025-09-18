import React from 'react';

/**
 * Componente que muestra etiquetas de zona para filtrar publicaciones.
 * Permite selección clara y cambio visual en hover y activo.
 * 
 * @param {Object} props
 * @param {Array} props.tags - Lista de etiquetas disponibles.
 * @param {function} props.onSelect - Callback para etiqueta seleccionada.
 * @param {string} props.selectedTag - Etiqueta actualmente seleccionada.
 */
export default function FilterTags({ tags, onSelect, selectedTag }) {
  return (
    <div className="d-flex flex-wrap gap-2">
      {tags.map(tag => (
        <button
          key={tag}
          type="button"
          className={`btn btn-sm rounded-pill ${
            selectedTag === tag ? 'btn-primary text-white' : 'btn-outline-primary'
          }`}
          onClick={() => onSelect(tag)}
          onMouseEnter={e => {
            if (selectedTag !== tag) e.currentTarget.classList.add('btn-light');
          }}
          onMouseLeave={e => {
            if (selectedTag !== tag) e.currentTarget.classList.remove('btn-light');
          }}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
