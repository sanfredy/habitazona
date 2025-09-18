import React from 'react';

/**
 * Pie de página con enlaces a redes sociales y copyright.
 */
export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#E0E7FF", padding: "2rem", textAlign: "center", marginTop: "2rem" }}>
      <p>© 2025 Habitazona. Todos los derechos reservados.</p>
      <div style={{ marginTop: "1rem" }}>
        <a href="https://twitter.com/habitazona" target="_blank" rel="noopener noreferrer" style={{ marginRight: "1rem" }}>Twitter</a>
        <a href="https://facebook.com/habitazona" target="_blank" rel="noopener noreferrer" style={{ marginRight: "1rem" }}>Facebook</a>
        <a href="https://instagram.com/habitazona" target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
    </footer>
  );
}
