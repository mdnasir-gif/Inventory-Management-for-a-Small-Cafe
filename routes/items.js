// routes/items.js
const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// GET all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new item
router.post('/', async (req, res) => {
  try {
    const { name, quantity, unit, category, price } = req.body;
    
    // Check if item already exists
    const existingItem = await Item.findOne({ name: name.toLowerCase() });
    if (existingItem) {
      return res.status(400).json({ error: 'Item already exists!' });
    }
    
    const newItem = new Item({ 
      name: name.toLowerCase(), 
      quantity: quantity || 0,
      unit: unit || 'pieces',
      category: category || 'Food',
      price: price || 0
    });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT restock item (add quantity)
router.put('/restock/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    
    const item = await Item.findById(id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    
    item.quantity += amount;
    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT use item (decrease quantity)
router.put('/use/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    
    const item = await Item.findById(id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    
    if (item.quantity < amount) {
      return res.status(400).json({ error: 'Insufficient stock!' });
    }
    
    item.quantity -= amount;
    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE item
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) return res.status(404).json({ error: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;