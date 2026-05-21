
const express    = require('express');
const router     = express.Router();
const passport   = require('passport');
const upload     = require('../middleware/uploadMiddleware');
const { googleCallback, apiLogin, apiSignup } = require('../controllers/authController');


router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'], prompt: 'select_account' })
);
router.get('/google/callback', (req, res, next) => {
  passport.authenticate('google', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      const msg = info && info.message ? info.message : 'Google authentication failed';
      return res.redirect(`/login?error=${encodeURIComponent(msg)}`);
    }
    req.user = user;
    googleCallback(req, res);
  })(req, res, next);
});


router.post('/login',  apiLogin);
router.post('/signup', upload.single('profilePic'), apiSignup);

module.exports = router;
