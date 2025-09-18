import React from 'react';

/**
 * Componente que muestra el perfil del usuario.
 * @param {Object} props
 * @param {Object} props.user - Objeto con datos del usuario.
 */
export default function Profile({ user }) {
  return (
    <div style={{ maxWidth: '600px', margin: 'auto', padding: '2rem' }}>
      <h2>Perfil de {user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Teléfono:</strong> {user.phone}</p>
    </div>
  );
}
