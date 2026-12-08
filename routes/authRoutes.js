const router = require('express').Router();
const { login, profile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
router.post('/login', login);
router.get('/profile', protect, profile);
module.exports = router;
