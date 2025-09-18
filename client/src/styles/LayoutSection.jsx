import React from "react";
import Sidebar from "../Sidebar";
import ContactForm from "../ContactForm";
import FooterLinks from "../FooterLinks";

/**
 * Sección: Layout
 */
export default function LayoutSection() {
  return (
    <section>
      <h2 className="h5 mb-3">Layout</h2>
      <div className="d-flex gap-3">
        <Sidebar />
        <div className="flex-fill"><ContactForm /></div>
      </div>
      <div className="mt-3">
        <FooterLinks links={[{ href:"#", label:"Inicio" }, { href:"#", label:"Contacto" }]} />
      </div>
    </section>
  );
}
