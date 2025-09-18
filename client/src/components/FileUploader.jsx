import React, { useState } from 'react';

/**
 * Componente para subir archivos, muestra nombre del archivo seleccionado.
 */
export default function FileUploader({ onFileSelect }) {
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if(file){
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      {fileName && <p>Archivo: {fileName}</p>}
    </div>
  );
}
