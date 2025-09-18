import React from 'react';

/**
 * Componente para paginación simple.
 * @param {Object} props
 * @param {number} props.currentPage - Página actual.
 * @param {number} props.totalPages - Número total de páginas.
 * @param {function} props.onPageChange - Callback para cambiar página.
 */
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = [];
  for(let i = 1; i <= totalPages; i++){
    pages.push(i);
  }

  return (
    <nav style={{display: 'flex', gap: '0.5rem', justifyContent: 'center', padding: '1rem'}}>
      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            backgroundColor: page === currentPage ? '#2563EB' : '#E0E7FF',
            color: page === currentPage ? 'white' : '#2563EB',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          {page}
        </button>
      ))}
    </nav>
  );
}
