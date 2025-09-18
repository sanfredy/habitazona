import React from 'react';

/**
 * Lista de enlaces para el footer.
 * @param {Array} links - Array de { href, label }
 */
export default function FooterLinks({ links }) {
  return (
    <ul className="list-unstyled">
      {links.map(({ href, label }) => (
        <li key={href}>
          <a href={href}>{label}</a>
        </li>
      ))}
    </ul>
  );
}
