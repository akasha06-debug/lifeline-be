const Emergency = require('../models/Emergency');
exports.list = async (req, res, next) => {
  try { res.json(await Emergency.find({ isActive: true }).sort({ serviceName: 1 }).lean()); }
  catch (error) { next(error); }
};
exports.search = async (req, res, next) => {
  try {
    const term = (req.query.q || '').trim();
    if (!term) return res.json(await Emergency.find({ isActive: true }).lean());
    res.json(await Emergency.find({ isActive: true, $or: [
      { serviceName: { $regex: term, $options: 'i' } }, { phoneNumber: { $regex: term, $options: 'i' } },
      { category: { $regex: term, $options: 'i' } }, { description: { $regex: term, $options: 'i' } }
    ] }).lean());
  } catch (error) { next(error); }
};
exports.getById = async (req, res, next) => {
  try {
    const emergency = await Emergency.findById(req.params.id);
    if (!emergency) return res.status(404).json({ message: 'Emergency not found' });
    res.json(emergency);
  } catch (error) { next(error); }
};
exports.create = async (req, res, next) => { try { res.status(201).json(await Emergency.create(req.body)); } catch (error) { next(error); } };
exports.update = async (req, res, next) => { try { res.json(await Emergency.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })); } catch (error) { next(error); } };
exports.remove = async (req, res, next) => { try { await Emergency.findByIdAndDelete(req.params.id); res.status(204).end(); } catch (error) { next(error); } };
