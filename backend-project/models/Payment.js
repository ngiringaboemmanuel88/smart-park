const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  RecordID: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingRecord', required: true },
  AmountPaid: { type: Number, required: true },
  PaymentDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', paymentSchema);
