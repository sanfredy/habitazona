const express = require('express');
const router = express.Router();
const Publicacion = require('../models/Publicacion');

// GET - Obtener publicaciones
router.get('/', async (req, res) => {
    try {
        console.log('📝 GET /api/publicaciones llamado'); // LOG para debug
        const publicaciones = await Publicacion.find({ activo: true })
            .sort({ destacado: -1, createdAt: -1 })
            .limit(12);
        
        console.log('✅ Publicaciones encontradas:', publicaciones.length); // LOG
        res.json({ publicaciones });
    } catch (error) {
        console.error('❌ Error en GET publicaciones:', error);
        res.status(500).json({ error: 'Error al obtener publicaciones' });
    }
});

// POST - Crear publicación  
router.post('/', async (req, res) => {
    try {
        console.log('📝 POST /api/publicaciones llamado con:', req.body);
        const nuevaPublicacion = new Publicacion(req.body);
        const guardada = await nuevaPublicacion.save();
        console.log('✅ Publicación guardada con ID:', guardada._id);
        res.status(201).json({ message: 'Publicación creada', publicacion: guardada });
    } catch (error) {
        console.error('❌ Error creando publicación:', error);
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;
