import React, { useState, useEffect } from 'react';

/**
 * Componente que alterna entre tema claro y oscuro.
 */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if(dark){
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} style={{
      padding: '0.5rem 1rem',
      backgroundColor: dark ? '#374151' : '#F3F4F6',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer'
    }}>
      {dark ? 'Modo Claro' : 'Modo Oscuro'}
    </button>
  );
}
