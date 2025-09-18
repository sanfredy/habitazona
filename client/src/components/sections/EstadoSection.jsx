import React from "react";
import ErrorDisplay from "../ErrorDisplay";
import ErrorFallback from "../ErrorFallback";
import Notification from "../Notification";
import Toast from "../Toast";

/**
 * Sección: Estado y Mensajes
 * Props: ninguna
 */
export default function EstadoSection() {
  return (
    <section>
      <h2 className="h5 mb-3">Estado y Mensajes</h2>
      <div className="mb-2"><ErrorDisplay message="¡Ocurrió un error!" /></div>
      <div className="mb-2"><ErrorFallback message="Mensaje de error de ejemplo" /></div>
      <div className="mb-2"><Notification message="Notification ejemplo" onClose={() => {}} /></div>
      <div className="mb-2"><Toast message="Este es un toast" /></div>
    </section>
  );
}
