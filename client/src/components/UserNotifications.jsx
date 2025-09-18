import React, { useState, useEffect } from 'react';

/**
 * Componente para mostrar notificaciones múltiples con cierre automático.
 * @param {Array} notifications 
 * @param {function} onRemove 
 */
export default function UserNotifications({ notifications, onRemove }) {
  useEffect(() => {
    if(notifications.length === 0) return;
    const timer = setTimeout(() => {
      onRemove(notifications[0].id);
    }, 3000);
    return () => clearTimeout(timer);
  }, [notifications, onRemove]);

  return (
    <div style={{position: 'fixed', top: 10, right: 10, zIndex: 9999}}>
      {notifications.map(n => (
        <div key={n.id} style={{background: '#10B981', color: 'white', padding: '10px', marginBottom: '5px', borderRadius: '5px'}}>
          {n.message}
        </div>
      ))}
    </div>
  );
}
