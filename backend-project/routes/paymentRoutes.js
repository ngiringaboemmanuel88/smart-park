const express = require('express');
const Payment = require('../models/Payment');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const payments = await Payment.find().populate({
      path: 'RecordID',
      populate: [
        { path: 'PlateNumber', model: 'Car' },
        { path: 'SlotNumber', model: 'ParkingSlot' }
      ]
    });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route to get daily report
router.get('/daily-report', async (req, res) => {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const payments = await Payment.find({
      PaymentDate: { $gte: startOfDay, $lte: endOfDay }
    }).populate({
      path: 'RecordID',
      populate: [
        { path: 'PlateNumber', model: 'Car' }
      ]
    });
    
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
