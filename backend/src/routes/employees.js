const router = require('express').Router();
const ctrl   = require('../controllers/employeeController');
const { auth, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/available-slots',         ctrl.getAvailableSlots);
router.get('/',                        ctrl.getAll);
router.get('/admin/all', auth, adminOnly, ctrl.getAllAdmin);
router.get('/:id',                     ctrl.getById);
router.post('/',   auth, adminOnly, upload.single('photo'), ctrl.create);
router.put('/:id', auth, adminOnly, upload.single('photo'), ctrl.update);
router.delete('/:id', auth, adminOnly, ctrl.remove);

module.exports = router;
