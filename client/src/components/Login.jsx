import React, { useState } from 'react';

/**
 * Formulario para inicio de sesión simple.
 */
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitForm = (e) => {
    e.preventDefault();
    alert(`Inicio sesión con: ${email}`);
  };

  return (
    <form onSubmit={submitForm} style={{ maxWidth: '400px', margin: 'auto', padding: '2rem' }}>
      <h2>Iniciar Sesión</h2>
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
      <button type="submit" className="btn btn-primary w-100">Ingresar</button>
    </form>
  );
}
