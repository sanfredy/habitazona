import React from "react";
import ImageCarousel from "../ImageCarousel";
import MapView from "../MapView";
import FileUploader from "../FileUploader";

/**
 * Sección: Multimedia y Mapa
 */
export default function MediaSection() {
  return (
    <section>
      <h2 className="h5 mb-3">Multimedia y Mapa</h2>
      <ImageCarousel images={["https://placekitten.com/900/300","https://placekitten.com/880/300"]} />
      <div className="my-3"><MapView latitude={4.7} longitude={-74.1} /></div>
      <FileUploader onFileSelect={file => alert(`Archivo: ${file.name}`)} />
    </section>
  );
}
