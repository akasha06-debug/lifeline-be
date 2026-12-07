const router = require('express').Router();
const c = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');
router.use(protect);
router.get('/', c.list);
router.post('/', c.create);
router.put('/:id', c.update);
router.delete('/:id', c.remove);
module.exports = router;
