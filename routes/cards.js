const express = require('express');
const router = express.Router();
const Card = require('../models/Card');


// listar todos, com ordenação por position
router.get('/', async (req, res) => {
    try {
        const cards = await Card.find().sort({ position: 1, createdAt: 1 });
        res.json(cards);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar cards' });
    }
});


// criar
router.post('/', async (req, res) => {
    try {
        const { title, description, column, position } = req.body;
        const card = new Card({ title, description, column, position });
        await card.save();
        // emitir evento via io (attached na req.app)
        const io = req.app.get('io');
        if (io) io.emit('update');
        res.status(201).json(card);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao criar card' });
    }
});


// atualizar (editar ou mover)
router.put('/:id', async (req, res) => {
    try {
        const updates = req.body;
        const card = await Card.findByIdAndUpdate(req.params.id, updates, { new: true });
        const io = req.app.get('io');
        if (io) io.emit('update');
        res.json(card);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao atualizar card' });
    }
});


// deletar
router.delete('/:id', async (req, res) => {
    try {
        await Card.findByIdAndDelete(req.params.id);
        const io = req.app.get('io');
        if (io) io.emit('update');
        res.sendStatus(200);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao deletar card' });
    }
});


module.exports = router;