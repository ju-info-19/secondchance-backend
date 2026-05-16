const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const { connectToDatabase } = require('../config/db');
const { ObjectId } = require('mongodb');

let db;

// Connexion à la base de données
connectToDatabase().then(database => { db = database; });

// GET /api/secondchance/items
router.get('/items', async (req, res) => {
    const items = await db.collection('items').find({}).toArray();
    res.json(items);
});

// GET /api/secondchance/items/:id
router.get('/items/:id', async (req, res) => {
    const item = await db.collection('items').findOne({ _id: new ObjectId(req.params.id) });
    res.json(item);
});

// POST avec upload de fichier
router.post('/items', upload.single('file'), async (req, res) => {
    const newItem = { ...req.body, imagePath: req.file?.path, createdAt: new Date() };
    const result = await db.collection('items').insertOne(newItem);
    res.status(201).json(result);
});

// DELETE /:id
router.delete('/items/:id', async (req, res) => {
    const result = await db.collection('items').deleteOne({ _id: new ObjectId(req.params.id) });
    res.json(result);
});

module.exports = router;