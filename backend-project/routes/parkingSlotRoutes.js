const express = require('express');
const ParkingSlot = require('../models/ParkingSlot');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const slot = new ParkingSlot(req.body);
    await slot.save();
    res.status(201).json(slot);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const slots = await ParkingSlot.find();
    res.json(slots);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const slot = await ParkingSlot.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(slot);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
