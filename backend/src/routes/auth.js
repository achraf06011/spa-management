const router = require('express').Router();
const ctrl   = require('../controllers/authController');
const { auth } = require('../middleware/auth');

router.post('/register',                  ctrl.register);
router.get( '/verify-email/:token',       ctrl.verifyEmail);
router.post('/resend-verification',       ctrl.resendVerification);
router.post('/login',                     ctrl.login);
router.get( '/me',          auth,         ctrl.getMe);
router.put( '/profile',     auth,         ctrl.updateProfile);
router.put( '/password',    auth,         ctrl.changePassword);
router.post('/forgot-password',           ctrl.forgotPassword);
router.post('/reset-password',            ctrl.resetPassword);

module.exports = router;
