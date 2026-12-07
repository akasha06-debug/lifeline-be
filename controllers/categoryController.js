const Category = require('../models/Category');
exports.list = async (req, res, next) => { try { res.json(await Category.find().sort({ name: 1 })); } catch (e) { next(e); } };
exports.getById = async (req, res, next) => { try { res.json(await Category.findById(req.params.id)); } catch (e) { next(e); } };
