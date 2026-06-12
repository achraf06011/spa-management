const router = require('express').Router();
const ctrl   = require('../controllers/statsController');
const { auth, adminOnly } = require('../middleware/auth');

router.use(auth, adminOnly);
router.get('/dashboard',            ctrl.getDashboard);
router.get('/monthly-reservations', ctrl.getMonthlyReservations);
router.get('/popular-services',     ctrl.getPopularServices);
router.get('/top-employees',        ctrl.getTopEmployees);
router.get('/revenue',              ctrl.getRevenueByMonth);

module.exports = router;
