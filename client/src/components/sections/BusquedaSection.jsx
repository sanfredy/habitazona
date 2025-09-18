import React from "react";
import Breadcrumbs from "../Breadcrumbs";
import SearchFilters from "../SearchFilters";
import SearchResults from "../SearchResults";
import Pagination from "../Pagination";

/**
 * Sección: Búsqueda y Listados
 * Props: zonas: string[], publicaciones: any[]
 */
export default function BusquedaSection({ zonas, publicaciones }) {
  return (
    <section>
      <h2 className="h5 mb-3">Búsqueda y Listados</h2>
      <Breadcrumbs items={zonas.map(z => ({ nombre: z, url: "#" }))} />
      <SearchFilters zonas={zonas} onZonaChange={() => {}} />
      <SearchResults results={publicaciones} />
      <div className="my-3">
        <Pagination currentPage={1} totalPages={5} onPageChange={(p) => alert(`Página ${p}`)} />
      </div>
    </section>
  );
}
