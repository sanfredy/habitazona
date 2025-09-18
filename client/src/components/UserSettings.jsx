import React, { useState } from 'react';

/**
 * Componente para ajustes de usuario, notificaciones.
 */
export default function UserSettings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const toggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
  };

  return (
    <div style={{maxWidth:'400px', margin:'auto', padding:'1rem'}}>
      <h3>Ajustes de Usuario</h3>
      <div className="form-check form-switch mb-3">
        <input 
          type="checkbox" 
          className="form-check-input"
          id="notificationsSwitch"
          checked={notificationsEnabled}
          onChange={toggleNotifications}
        />
        <label className="form-check-label" htmlFor="notificationsSwitch">Notificaciones</label>
      </div>
    </div>
  );
}
