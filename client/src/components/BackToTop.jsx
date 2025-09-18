import React, { useState, useEffect } from 'react';

/**
 * Botón para volver al inicio de página que aparece al scroll.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.pageYOffset > 300);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({top: 0, behavior: 'smooth'});

  if(!visible) return null;

  return (
    <button 
      onClick={scrollTop} 
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: '#2563EB',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        cursor: 'pointer',
        fontSize: '20px',
      }}
      aria-label="Volver arriba"
    >↑</button>
  );
}
