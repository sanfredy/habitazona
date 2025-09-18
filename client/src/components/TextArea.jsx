import React from 'react';

/**
 * TextArea genérica reutilizable con label.
 * @param {string} label
 * @param {string} value
 * @param {function} onChange
 * @param {number} rows
 */
export default function TextArea({ label, value, onChange, rows = 3 }) {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <textarea
        className="form-control"
        value={value}
        rows={rows}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
