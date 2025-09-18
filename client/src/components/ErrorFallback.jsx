import React from 'react';

/**
 * Fallback de error visual para la UI.
 * @param {string} message
 */
export default function ErrorFallback({ message }) {
  return (
    <div style={{backgroundColor: '#F87171', color: 'white', padding: '1rem', borderRadius: '6px'}}>
      <strong>Error:</strong> {message}
    </div>
  );
}
