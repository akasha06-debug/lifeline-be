const router = require('express').Router();
const { rateLimit } = require('express-rate-limit');
const controller = require('../controllers/incidentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const publicIncidentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many emergency reports from this connection. Please retry later.' }
});

router.post('/incidents', publicIncidentLimiter, controller.create);
router.get('/incidents', protect, adminOnly, controller.list);
router.patch('/incidents/:incidentId/status', protect, adminOnly, controller.updateStatus);

module.exports = router;
