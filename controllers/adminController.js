const User = require('../models/User');
const Emergency = require('../models/Emergency');
exports.users = async (req, res) => res.json(await User.find().select('-passwordHash').sort({ createdAt: -1 }));
exports.emergencies = async (req, res) => res.json(await Emergency.find().sort({ serviceName: 1 }));
exports.verifyEmergency = async (req, res, next) => {
  try {
    const emergency = await Emergency.findByIdAndUpdate(req.params.id, { verificationStatus: 'verified', verifiedAt: new Date() }, { new: true, runValidators: true });
    if (!emergency) return res.status(404).json({ message: 'Emergency not found' });
    res.json(emergency);
  } catch (e) { next(e); }
};
