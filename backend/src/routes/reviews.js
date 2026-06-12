const router = require('express').Router();
const ctrl   = require('../controllers/reviewController');
const { auth, adminOnly } = require('../middleware/auth');

router.get('/',                             ctrl.getAll);
router.post('/',              auth,         ctrl.create);
router.patch('/:id/publish',  auth, adminOnly, ctrl.togglePublish);
router.delete('/:id',         auth, adminOnly, ctrl.remove);

module.exports = router;
