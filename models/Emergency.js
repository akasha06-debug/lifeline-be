const mongoose = require('mongoose');
const emergencySchema = new mongoose.Schema({
  serviceName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, default: '' },
  country: { type: String, default: 'India' },
  state: String,
  district: String,
  source: String,
  verificationStatus: { type: String, enum: ['verified', 'unverified'], default: 'unverified' },
  verifiedAt: Date,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Emergency', emergencySchema);
