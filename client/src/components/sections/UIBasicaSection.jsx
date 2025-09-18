import React from "react";
import SpinnerSmall from "../SpinnerSmall";
import Loader from "../Loader";
import NavLink from "../NavLink";
import DatePicker from "../DatePicker";
import TextArea from "../TextArea";

/**
 * Sección: UI Básica
 */
export default function UIBasicaSection() {
  return (
    <section>
      <h2 className="h5 mb-3">UI Básica</h2>
      <div className="d-flex align-items-center flex-wrap gap-3">
        <SpinnerSmall />
        <Loader />
        <NavLink to="#" active={true}>Enlace activo</NavLink>
        <DatePicker value="" onChange={() => {}} />
        <TextArea label="Descripción" value="Texto inicial" onChange={() => {}} />
      </div>
    </section>
  );
}
