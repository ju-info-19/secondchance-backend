const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { connectToDatabase } = require('../config/db');
const router = express.Router();

let db;
connectToDatabase().then(database => { db = database; });

router.post('/register', async (req, res) => {
    const { email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await db.collection('users').insertOne({ email, password: hashed });
    res.json({ message: '✅ Utilisateur créé' });
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await db.collection('users').findOne({ email });
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } else res.status(401).json({ error: 'Identifiants invalides' });
});

router.put('/update', async (req, res) => {
    const { email, newData } = req.body;
    await db.collection('users').updateOne({ email }, { $set: newData });
    res.json({ message: '✅ Informations mises à jour' });
});

module.exports = router;