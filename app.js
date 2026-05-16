const express = require('express');
const cors = require('cors');
const itemsRoutes = require('./routes/secondChanceItemsRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/secondchance', itemsRoutes);
app.use('/api/secondchance/search', searchRoutes);

module.exports = app;