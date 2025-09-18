import React, { useState } from 'react';

/**
 * Formulario para registro simple de usuarios.
 */
export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitForm = (e) => {
    e.preventDefault();
    alert(`Registro: ${name} - ${email}`);
  };

  return (
    <form onSubmit={submitForm} style={{ maxWidth: '400px', margin: 'auto', padding: '2rem' }}>
      <h2>Crear Cuenta</h2>
      <input
        type="text"
        placeholder="Nombre completo"
        value={name}
        onChange={e => setName(e.target.value)}
        required
        className="form-control mb-3"
      />
      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        className="form-control mb-3"
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
        className="form-control mb-3"
      />
      <button type="submit" className="btn btn-primary w-100">Registrar</button>
    </form>
  );
}
