const Category = require('../models/Category');
exports.list = async (req, res, next) => { try { res.json(await Category.find({ isActive: { $ne: false } }).sort({ name: 1 })); } catch (e) { next(e); } };
exports.getById = async (req, res, next) => { try { res.json(await Category.findOne({ _id: req.params.id, isActive: { $ne: false } })); } catch (e) { next(e); } };
