const express = require('express');
const router = express.Router();
const Publicacion = require('../models/Publicacion');

// GET - Obtener publicaciones con filtros
router.get('/', async (req, res) => {
    try {
        const { zona, tipo, precioMin, precioMax } = req.query;
        const filtros = { activo: true };
        
        if (zona) filtros.zona = zona;
        if (tipo) filtros.tipo = tipo;
        if (precioMin || precioMax) {
            filtros.precio = {};
            if (precioMin) filtros.precio.$gte = Number(precioMin);
            if (precioMax) filtros.precio.$lte = Number(precioMax);
        }

        const publicaciones = await Publicacion
            .find(filtros)
            .sort({ destacado: -1, createdAt: -1 })
            .limit(12);

        res.json({ publicaciones });
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener publicaciones' });
    }
});

// POST - Crear publicación
router.post('/', async (req, res) => {
    try {
        const nuevaPublicacion = new Publicacion(req.body);
        await nuevaPublicacion.save();
        res.status(201).json({ message: 'Publicación creada', publicacion: nuevaPublicacion });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;
