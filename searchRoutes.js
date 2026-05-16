const express = require('express');
const router = express.Router();
const { connectToDatabase } = require('../config/db');

let db;
connectToDatabase().then(database => { db = database; });

router.get('/search', async (req, res) => {
    const { category, keyword } = req.query;
    let filter = {};
    if (category) filter.category = category;
    if (keyword) filter.title = { $regex: keyword, $options: 'i' };
    const results = await db.collection('items').find(filter).toArray();
    res.json(results);
});

module.exports = router;