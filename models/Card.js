const mongoose = require('mongoose');


const CardSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, default: '' },
    column: { type: String, required: true, enum: ['todo', 'doing', 'done'], default: 'todo' },
    position: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Card', CardSchema);