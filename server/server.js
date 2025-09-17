const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Conectado a MongoDB Atlas'))
.catch(err => console.error('❌ Error conectando a MongoDB:', err));

// Esquema de Publicación (directamente en server.js para simplicidad)
const publicacionSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: [true, 'El título es obligatorio'],
        trim: true,
        maxlength: [100, 'El título no puede superar 100 caracteres']
    },
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria'],
        trim: true,
        maxlength: [1000, 'La descripción no puede superar 1000 caracteres']
    },
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio debe ser mayor a 0']
    },
    zona: {
        type: String,
        required: [true, 'La zona es obligatoria'],
        enum: [
            'Suba', 'Chapinero', 'Teusaquillo', 'Engativá', 'Kennedy',
            'Soacha', 'Chía', 'Mosquera', 'Funza', 'Facatativá', 'Zipaquirá'
        ]
    },
    tipo: {
        type: String,
        required: [true, 'El tipo es obligatorio'],
        enum: ['habitacion', 'apartaestudio', 'apartamento']
    },
    contacto: {
        nombre: {
            type: String,
            required: [true, 'El nombre de contacto es obligatorio'],
            trim: true
        },
        telefono: {
            type: String,
            required: [true, 'El teléfono es obligatorio'],
            trim: true
        },
        email: {
            type: String,
            trim: true,
            lowercase: true
        }
    },
    fotos: [{
        type: String
    }],
    destacado: {
        type: Boolean,
        default: false
    },
    activo: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Publicacion = mongoose.model('Publicacion', publicacionSchema);

// RUTAS

// Ruta principal
app.get('/', (req, res) => {
    res.json({ 
        message: '🏠 API Habitazona funcionando',
        version: '1.0.0',
        endpoints: ['/api/publicaciones'],
        zonas: [
            'Suba', 'Chapinero', 'Teusaquillo', 'Engativá', 'Kennedy',
            'Soacha', 'Chía', 'Mosquera', 'Funza', 'Facatativá', 'Zipaquirá'
        ]
    });
});

// GET /api/publicaciones - Obtener todas las publicaciones con filtros
app.get('/api/publicaciones', async (req, res) => {
    try {
        console.log('📝 GET /api/publicaciones - Filtros:', req.query);
        
        const { zona, tipo, precioMin, precioMax, page = 1, limit = 12 } = req.query;
        
        // Construir filtros
        const filtros = { activo: true };
        
        if (zona) filtros.zona = zona;
        if (tipo) filtros.tipo = tipo;
        if (precioMin) filtros.precio = { ...filtros.precio, $gte: Number(precioMin) };
        if (precioMax) filtros.precio = { ...filtros.precio, $lte: Number(precioMax) };

        // Buscar publicaciones (destacadas primero)
        const publicaciones = await Publicacion
            .find(filtros)
            .sort({ destacado: -1, createdAt: -1 })
            .limit(Number(limit));
        
        const total = await Publicacion.countDocuments(filtros);
        
        console.log(`✅ Encontradas ${publicaciones.length} publicaciones de ${total} totales`);
        
        res.json({
            publicaciones,
            pagination: {
                current: Number(page),
                total: Math.ceil(total / limit),
                count: total
            }
        });
    } catch (error) {
        console.error('❌ Error obteniendo publicaciones:', error);
        res.status(500).json({ error: 'Error al obtener publicaciones' });
    }
});

// POST /api/publicaciones - Crear nueva publicación
app.post('/api/publicaciones', async (req, res) => {
    try {
        console.log('📝 POST /api/publicaciones - Datos recibidos:', {
            titulo: req.body.titulo,
            zona: req.body.zona,
            precio: req.body.precio,
            tipo: req.body.tipo
        });
        
        const nuevaPublicacion = new Publicacion(req.body);
        const publicacionGuardada = await nuevaPublicacion.save();
        
        console.log('✅ Publicación guardada con ID:', publicacionGuardada._id);
        
        res.status(201).json({
            message: 'Publicación creada exitosamente',
            publicacion: publicacionGuardada
        });
    } catch (error) {
        console.error('❌ Error creando publicación:', error);
        
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ 
                error: 'Datos inválidos', 
                detalles: errores 
            });
        }
        
        res.status(500).json({ error: 'Error al crear la publicación' });
    }
});

// PUT /api/publicaciones/:id - Actualizar publicación (para admin)
app.put('/api/publicaciones/:id', async (req, res) => {
    try {
        const publicacionActualizada = await Publicacion.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        
        if (!publicacionActualizada) {
            return res.status(404).json({ error: 'Publicación no encontrada' });
        }
        
        res.json({
            message: 'Publicación actualizada exitosamente',
            publicacion: publicacionActualizada
        });
    } catch (error) {
        console.error('❌ Error actualizando publicación:', error);
        res.status(500).json({ error: 'Error al actualizar la publicación' });
    }
});

// DELETE /api/publicaciones/:id - Eliminar publicación (soft delete)
app.delete('/api/publicaciones/:id', async (req, res) => {
    try {
        const publicacionEliminada = await Publicacion.findByIdAndUpdate(
            req.params.id,
            { activo: false },
            { new: true }
        );
        
        if (!publicacionEliminada) {
            return res.status(404).json({ error: 'Publicación no encontrada' });
        }
        
        res.json({ message: 'Publicación eliminada exitosamente' });
    } catch (error) {
        console.error('❌ Error eliminando publicación:', error);
        res.status(500).json({ error: 'Error al eliminar la publicación' });
    }
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error('❌ Error global:', err.stack);
    res.status(500).json({ 
        error: 'Algo salió mal!',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Error interno del servidor'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Endpoint no encontrado' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    console.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📍 API disponible en: http://localhost:${PORT}/api/publicaciones`);
    console.log(`🗺️ Zonas incluidas: 11 (Bogotá + Cundinamarca)`);
});

module.exports = app;
