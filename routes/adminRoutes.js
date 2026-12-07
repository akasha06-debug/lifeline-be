const router = require('express').Router();
const c = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
router.use(protect, adminOnly);
router.get('/users', c.users);
router.get('/emergencies', c.emergencies);
router.put('/emergencies/:id/verify', c.verifyEmergency);
module.exports = router;
