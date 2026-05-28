// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cafeInventory';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected to Cafe Inventory'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Routes
const itemRoutes = require('./routes/items');
app.use('/api/items', itemRoutes);

app.listen(PORT, () => {
  console.log(`☕ Cafe Inventory Server running on http://localhost:${PORT}`);
});