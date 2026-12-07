const router = require('express').Router();
const SafetyInstruction = require('../models/SafetyInstruction');
router.get('/', async (req, res, next) => { try { res.json(await SafetyInstruction.find().sort({ emergencyType: 1 })); } catch (e) { next(e); } });
router.get('/:id', async (req, res, next) => { try { res.json(await SafetyInstruction.findById(req.params.id)); } catch (e) { next(e); } });
module.exports = router;
