// models/Item.js
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Item name is required'],
    unique: true,
    trim: true,
    lowercase: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [0, 'Quantity cannot be negative'],
    default: 0
  },
  unit: {
    type: String,
    enum: ['kg', 'g', 'L', 'mL', 'pieces', 'bags', 'boxes'],
    default: 'pieces'
  },
  minStockLevel: {
    type: Number,
    default: 5,
    help: 'Alert when stock falls below this level'
  },
  category: {
    type: String,
    enum: ['Beverages', 'Food', 'Supplies', 'Dairy', 'Snacks'],
    default: 'Food'
  },
  price: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Item', itemSchema);