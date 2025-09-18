import React, { useState } from 'react';

/**
 * Formulario de contacto simple.
 */
export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submitForm = (e) => {
    e.preventDefault();
    alert(`Mensaje enviado de ${name}: ${message}`);
  };

  return (
    <form onSubmit={submitForm} style={{ maxWidth: '500px', margin: 'auto', padding: '1rem' }}>
      <h3>Contacto</h3>
      <input
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={e => setName(e.target.value)}
        className="form-control mb-3"
        required
      />
      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="form-control mb-3"
        required
      />
      <textarea
        placeholder="Mensaje"
        value={message}
        onChange={e => setMessage(e.target.value)}
        className="form-control mb-3"
        rows={4}
        required
      />
      <button type="submit" className="btn btn-primary w-100">Enviar</button>
    </form>
  );
}
