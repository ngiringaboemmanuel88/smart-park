const mongoose = require('mongoose');

const parkingRecordSchema = new mongoose.Schema({
  PlateNumber: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
  SlotNumber: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingSlot', required: true },
  EntryTime: { type: Date, default: Date.now },
  ExitTime: { type: Date },
  Duration: { type: Number } // Duration in hours
});

module.exports = mongoose.model('ParkingRecord', parkingRecordSchema);
