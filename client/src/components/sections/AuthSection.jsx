import React from "react";
import Login from "../Login";
import Register from "../Register";

/**
 * Sección: Autenticación
 */
export default function AuthSection() {
  return (
    <section>
      <h2 className="h5 mb-3">Autenticación</h2>
      <div className="pg-row">
        <div className="pg-col-6"><Login /></div>
        <div className="pg-col-6"><Register /></div>
      </div>
    </section>
  );
}
