import React, { useState } from 'react';

/**
 * Formulario para editar datos del usuario.
 */
export default function UserProfileForm({ user, onSave }) {
  const [nombre, setNombre] = useState(user.nombre || '');
  const [email, setEmail] = useState(user.email || '');
  const [telefono, setTelefono] = useState(user.telefono || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ nombre, email, telefono });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
      <h3>Editar perfil</h3>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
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
        type="tel"
        placeholder="Teléfono"
        value={telefono}
        onChange={e => setTelefono(e.target.value)}
        className="form-control mb-3"
      />
      <button type="submit" className="btn btn-primary w-100">Guardar</button>
    </form>
  );
}
