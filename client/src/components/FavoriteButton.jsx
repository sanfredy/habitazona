import React from "react";

/**
 * Botón de favorito simple.
 * Props: active (bool), onToggle (fn)
 */
export default function FavoriteButton({ active = false, onToggle }) {
  return (
    <button
      className={`btn btn-sm ${active ? "btn-success" : "btn-outline-secondary"}`}
      onClick={onToggle}
      aria-pressed={active}
      aria-label={active ? "Quitar de favoritos" : "Agregar a favoritos"}
      type="button"
    >
      {active ? "★ Favorito" : "☆ Favorito"}
    </button>
  );
}
