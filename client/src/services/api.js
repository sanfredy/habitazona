import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Obtener publicaciones con filtros
export const obtenerPublicaciones = async (params = {}) => {
  try {
    const response = await api.get('/publicaciones', { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Crear nueva publicación
export const crearPublicacion = async (datosPublicacion) => {
  try {
    const response = await api.post('/publicaciones', datosPublicacion);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;
