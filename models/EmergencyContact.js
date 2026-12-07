const mongoose = require('mongoose');
const contactSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contactName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  relationship: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('EmergencyContact', contactSchema);
