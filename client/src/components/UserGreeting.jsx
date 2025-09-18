import React from 'react';

/**
 * Saludo personalizado para usuario activo.
 * @param {string} userName
 */
export default function UserGreeting({ userName }) {
  return (
    <h2>Hola, {userName}! 👋</h2>
  );
}
