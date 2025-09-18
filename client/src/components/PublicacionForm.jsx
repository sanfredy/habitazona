import React, { useState } from 'react';

/**
 * Formulario para crear o editar una publicación.
 * Controla inputs de título, precio y envío via submit.
 */
export default function PublicacionForm() {
  const [titulo, setTitulo] = useState('');
  const [precio, setPrecio] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría lógica para enviar datos al backend
    alert(`Publicación creada: ${titulo} por ${precio}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <input
        type="text"
        placeholder="Título de la publicación"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
        style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc' }}
      />
      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        required
        style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc' }}
      />
      <button type="submit" style={{ backgroundColor: '#10B981', color: 'white', padding: '0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>
        Publicar
      </button>
    </form>
  );
}
