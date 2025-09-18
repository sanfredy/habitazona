import React from 'react';

/**
 * Componente básico de selector de fecha controlado.
 */
export default function DatePicker({ value, onChange }) {
  return (
    <input 
      type="date" 
      className="form-control" 
      value={value} 
      onChange={e => onChange(e.target.value)} 
    />
  );
}
