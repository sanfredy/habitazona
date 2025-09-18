import React from "react";
import PublicacionCard from "./PublicacionCard";
import SkeletonCard from "./SkeletonCard";
import SearchResultsVirtualLite from "./SearchResultsVirtualLite";
import AutoSizerViewport from "./AutoSizerViewport";

/**
 * Resultados con estados de carga, favoritos y virtualización opcional.
 */
export default function SearchResults({
  results = [],
  isLoading = false,
  useVirtual = false,
  isFav = () => false,
  onToggleFav = () => {}
}) {
  const list = Array.isArray(results) ? results : [];

  if (isLoading) {
    return (
      <div className="row">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="col-md-6 col-lg-3 mb-3">
            <SkeletonCard />
          </div>
        ))}
      </div>
    );
  }

  if (list.length === 0) {
    return <p className="text-center mt-4">No se encontraron resultados.</p>;
  }

  const shouldVirtualize = useVirtual || list.length > 60;

  if (shouldVirtualize) {
    return (
      <AutoSizerViewport minHeight={420}>
        {(height) => (
          <SearchResultsVirtualLite results={list} rowHeight={164} height={height} />
        )}
      </AutoSizerViewport>
    );
  }

  return (
    <div className="row">
      {list.map((pub) => (
        <div key={pub?._id ?? Math.random()} className="col-md-6 col-lg-3 mb-3">
          <PublicacionCard
            publicacion={pub}
            favActive={isFav(pub?._id)}
            onToggleFav={onToggleFav}
          />
        </div>
      ))}
    </div>
  );
}
