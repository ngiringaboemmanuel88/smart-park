const express = require('express');
const ParkingRecord = require('../models/ParkingRecord');
const ParkingSlot = require('../models/ParkingSlot');
const Payment = require('../models/Payment');

const router = express.Router();

// Insert record
router.post('/', async (req, res) => {
  try {
    const { PlateNumber, SlotNumber } = req.body;
    const record = new ParkingRecord({ PlateNumber, SlotNumber });
    await record.save();
    
    // Update slot status to Occupied
    await ParkingSlot.findByIdAndUpdate(SlotNumber, { SlotStatus: 'Occupied' });
    
    res.status(201).json(record);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Retrieve records
router.get('/', async (req, res) => {
  try {
    const records = await ParkingRecord.find().populate('PlateNumber').populate('SlotNumber');
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update record (Exit)
router.put('/:id', async (req, res) => {
  try {
    const recordId = req.params.id;
    const exitTime = new Date();
    
    const record = await ParkingRecord.findById(recordId);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    
    // Calculate duration in hours
    const diffMs = exitTime - record.EntryTime;
    const diffHours = Math.ceil(diffMs / (1000 * 60 * 60)); // rounded up to nearest hour
    const duration = Math.max(1, diffHours); // Minimum 1 hour
    
    record.ExitTime = exitTime;
    record.Duration = duration;
    await record.save();
    
    // Update slot status to Available
    await ParkingSlot.findByIdAndUpdate(record.SlotNumber, { SlotStatus: 'Available' });
    
    // Create Payment
    const amountPaid = duration * 500;
    const payment = new Payment({ RecordID: record._id, AmountPaid: amountPaid });
    await payment.save();
    
    res.json({ record, payment });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete record
router.delete('/:id', async (req, res) => {
  try {
    await ParkingRecord.findByIdAndDelete(req.params.id);
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
