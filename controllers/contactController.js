const EmergencyContact = require('../models/EmergencyContact');
exports.list = async (req, res) => res.json(await EmergencyContact.find({ userId: req.user._id }).sort({ contactName: 1 }));
exports.create = async (req, res, next) => { try { res.status(201).json(await EmergencyContact.create({ ...req.body, userId: req.user._id })); } catch (e) { next(e); } };
exports.update = async (req, res, next) => { try { const contact = await EmergencyContact.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, { new: true, runValidators: true }); if (!contact) return res.status(404).json({ message: 'Contact not found' }); res.json(contact); } catch (e) { next(e); } };
exports.remove = async (req, res, next) => { try { const contact = await EmergencyContact.findOneAndDelete({ _id: req.params.id, userId: req.user._id }); if (!contact) return res.status(404).json({ message: 'Contact not found' }); res.status(204).end(); } catch (e) { next(e); } };
