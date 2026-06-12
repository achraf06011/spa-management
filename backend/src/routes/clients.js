const router = require('express').Router();
const ctrl   = require('../controllers/clientController');
const { auth, adminOnly } = require('../middleware/auth');

router.use(auth, adminOnly);
router.get('/',                   ctrl.getAll);
router.get('/:id',                ctrl.getById);
router.patch('/:id/toggle',       ctrl.toggleActive);

module.exports = router;
