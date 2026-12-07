const mongoose = require('mongoose');
const safetySchema = new mongoose.Schema({
  emergencyType: { type: String, required: true },
  title: { type: String, required: true },
  instructions: [{ type: String, required: true }],
  language: { type: String, default: 'en' },
  source: String
});
module.exports = mongoose.model('SafetyInstruction', safetySchema);
