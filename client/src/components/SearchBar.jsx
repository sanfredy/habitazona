// client/src/components/SearchBar.jsx

import React, { useState, useEffect } from 'react';

/**
 * Barra de búsqueda con debounce para búsqueda de publicaciones.
 */
export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(text.trim());
    }, 500);
    return () => clearTimeout(handler);
  }, [text, onSearch]);

  return (
    <input
      type="search"
      className="form-control"
      placeholder="Buscar por zona o título..."
      value={text}
      onChange={e => setText(e.target.value)}
    />
  );
}
