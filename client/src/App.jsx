import React, { Suspense, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/**
 * Carga diferida del Playground para mejorar rendimiento y evitar
 * bloqueos de renderizado en la ruta inicial.
 */
const Playground = React.lazy(() => import("./components/Playground"));

/**
 * App principal con layout vertical (footer al final),
 * rutas básicas y manejo de fallback de carga.
 */
function App() {
  const [activeTab, setActiveTab] = useState("playground");

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-fill">
          <Suspense fallback={<div className="container py-5 text-center">Cargando…</div>}>
            <Routes>
              <Route path="/" element={<Navigate to="/playground" replace />} />
              <Route path="/playground" element={<Playground />} />
              <Route path="*" element={<div className="container py-5 text-center">Página no encontrada</div>} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
