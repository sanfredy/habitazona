import React, { useState } from 'react';
import { crearPublicacion } from '../services/api';

function Publicar() {
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    precio: '',
    zona: '',
    tipo: '',
    contacto: {
      nombre: '',
      telefono: '',
      email: ''
    },
    fotos: ['']
  });

  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  const zonas = [
    'Suba', 'Chapinero', 'Teusaquillo', 'Engativá', 'Kennedy',
    'Soacha', 'Chía', 'Mosquera', 'Funza', 'Facatativá', 'Zipaquirá'
  ];

  const tipos = [
    { valor: 'habitacion', etiqueta: 'Habitación' },
    { valor: 'apartaestudio', etiqueta: 'Apartaestudio' },
    { valor: 'apartamento', etiqueta: 'Apartamento' }
  ];

  const handleChange = (campo, valor) => {
    if (campo.includes('.')) {
      const [padre, hijo] = campo.split('.');
      setFormData(prev => ({
        ...prev,
        [padre]: {
          ...prev[padre],
          [hijo]: valor
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [campo]: valor
      }));
    }
  };

  const handleFotoChange = (index, valor) => {
    const nuevasFotos = [...formData.fotos];
    nuevasFotos[index] = valor;
    setFormData(prev => ({
      ...prev,
      fotos: nuevasFotos
    }));
  };

  const agregarFoto = () => {
    if (formData.fotos.length < 5) {
      setFormData(prev => ({
        ...prev,
        fotos: [...prev.fotos, '']
      }));
    }
  };

  const validarFormulario = () => {
    const errores = [];
    
    if (!formData.titulo.trim()) errores.push('El título es obligatorio');
    if (!formData.descripcion.trim()) errores.push('La descripción es obligatoria');
    if (!formData.precio || formData.precio <= 0) errores.push('El precio debe ser mayor a 0');
    if (!formData.zona) errores.push('Debe seleccionar una zona');
    if (!formData.tipo) errores.push('Debe seleccionar el tipo');
    if (!formData.contacto.nombre.trim()) errores.push('El nombre es obligatorio');
    if (!formData.contacto.telefono.trim()) errores.push('El teléfono es obligatorio');

    return errores;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errores = validarFormulario();
    if (errores.length > 0) {
      setMensaje({
        tipo: 'error',
        texto: errores.join(', ')
      });
      return;
    }

    try {
      setLoading(true);
      setMensaje({ tipo: '', texto: '' });

      // Limpiar fotos vacías
      const datosLimpios = {
        ...formData,
        fotos: formData.fotos.filter(foto => foto.trim() !== ''),
        precio: Number(formData.precio)
      };

      await crearPublicacion(datosLimpios);
      
      setMensaje({
        tipo: 'exito',
        texto: '¡Publicación creada exitosamente!'
      });

      // Limpiar formulario
      setFormData({
        titulo: '',
        descripcion: '',
        precio: '',
        zona: '',
        tipo: '',
        contacto: { nombre: '', telefono: '', email: '' },
        fotos: ['']
      });

    } catch (error) {
      setMensaje({
        tipo: 'error',
        texto: 'Error al crear la publicación'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-header">
              <h2 className="h4 mb-0">
                <i className="fas fa-plus text-primary me-2"></i>
                Publicar Habitación o Apartamento
              </h2>
            </div>
            
            <div className="card-body">
              {mensaje.texto && (
                <div className={`alert ${mensaje.tipo === 'exito' ? 'alert-success' : 'alert-danger'} mb-4`}>
                  {mensaje.texto}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* Información básica */}
                <h5 className="border-bottom pb-2 mb-3">📝 Información Básica</h5>
                
                <div className="mb-3">
                  <label className="form-label fw-bold">Título *</label>
                  <input 
                    type="text"
                    className="form-control"
                    placeholder="Ej: Habitación cómoda en Chapinero"
                    value={formData.titulo}
                    onChange={(e) => handleChange('titulo', e.target.value)}
                    maxLength="100"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Descripción *</label>
                  <textarea 
                    className="form-control"
                    rows="4"
                    placeholder="Describe tu propiedad..."
                    value={formData.descripcion}
                    onChange={(e) => handleChange('descripcion', e.target.value)}
                    maxLength="1000"
                  ></textarea>
                </div>

                <div className="row mb-3">
                  <div className="col-md-4">
                    <label className="form-label fw-bold">Precio mensual *</label>
                    <div className="input-group">
                      <span className="input-group-text">$</span>
                      <input 
                        type="number"
                        className="form-control"
                        placeholder="300000"
                        value={formData.precio}
                        onChange={(e) => handleChange('precio', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-bold">Zona *</label>
                    <select 
                      className="form-select"
                      value={formData.zona}
                      onChange={(e) => handleChange('zona', e.target.value)}
                    >
                      <option value="">Seleccionar zona</option>
                      {zonas.map(zona => (
                        <option key={zona} value={zona}>{zona}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-bold">Tipo *</label>
                    <select 
                      className="form-select"
                      value={formData.tipo}
                      onChange={(e) => handleChange('tipo', e.target.value)}
                    >
                      <option value="">Seleccionar tipo</option>
                      {tipos.map(tipo => (
                        <option key={tipo.valor} value={tipo.valor}>
                          {tipo.etiqueta}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Información de contacto */}
                <h5 className="border-bottom pb-2 mb-3">📞 Información de Contacto</h5>
                
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Nombre *</label>
                    <input 
                      type="text"
                      className="form-control"
                      placeholder="Tu nombre completo"
                      value={formData.contacto.nombre}
                      onChange={(e) => handleChange('contacto.nombre', e.target.value)}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-bold">Teléfono/WhatsApp *</label>
                    <input 
                      type="tel"
                      className="form-control"
                      placeholder="3001234567"
                      value={formData.contacto.telefono}
                      onChange={(e) => handleChange('contacto.telefono', e.target.value)}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Email (opcional)</label>
                  <input 
                    type="email"
                    className="form-control"
                    placeholder="tu@email.com"
                    value={formData.contacto.email}
                    onChange={(e) => handleChange('contacto.email', e.target.value)}
                  />
                </div>

                {/* Fotos */}
                <h5 className="border-bottom pb-2 mb-3">📷 Fotos (opcional)</h5>
                
                {formData.fotos.map((foto, index) => (
                  <div key={index} className="mb-3">
                    <label className="form-label">Foto {index + 1}</label>
                    <input 
                      type="url"
                      className="form-control"
                      placeholder="https://ejemplo.com/imagen.jpg"
                      value={foto}
                      onChange={(e) => handleFotoChange(index, e.target.value)}
                    />
                  </div>
                ))}
                
                {formData.fotos.length < 5 && (
                  <button 
                    type="button"
                    className="btn btn-outline-primary btn-sm mb-4"
                    onClick={agregarFoto}
                  >
                    <i className="fas fa-plus me-1"></i>
                    Agregar otra foto
                  </button>
                )}

                {/* Botón enviar */}
                <button 
                  type="submit"
                  className="btn btn-primary btn-lg w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Publicando...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-check me-2"></i>
                      Publicar Gratis
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Publicar;
