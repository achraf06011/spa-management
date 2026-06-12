const router = require('express').Router();
const ctrl   = require('../controllers/productController');
const { auth, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/categories',              ctrl.getProductCategories);
router.get('/',                        ctrl.getAll);
router.get('/:id',                     ctrl.getById);
router.post('/',   auth, adminOnly, upload.single('image'), ctrl.create);
router.put('/:id', auth, adminOnly, upload.single('image'), ctrl.update);
router.patch('/:id/stock', auth, adminOnly, ctrl.updateStock);
router.delete('/:id', auth, adminOnly, ctrl.remove);

module.exports = router;
