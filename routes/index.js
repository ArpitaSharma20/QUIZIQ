
const express        = require('express');
const router         = express.Router();
const { getHome, getAbout, getDashboard } = require('../controllers/userController');
const { getQuiz, getQuizCategory, getResult } = require('../controllers/quizController');
const { getLogin, getSignup, postLogin, postSignup, logout } = require('../controllers/authController');
const { loadUser, requireAuth } = require('../middleware/authMiddleware');
const upload         = require('../middleware/uploadMiddleware');


router.get('/',        loadUser, getHome);
router.get('/about',   loadUser, getAbout);
router.get('/login',   loadUser, getLogin);
router.get('/signup',  loadUser, getSignup);
router.post('/login',  loadUser, postLogin);
router.post('/signup', loadUser, upload.single('profilePic'), postSignup);
router.get('/logout',  logout);


router.get('/dashboard', loadUser, requireAuth, getDashboard);
router.get('/quiz',      loadUser, getQuiz);
router.get('/quiz/:category', loadUser, getQuizCategory);
router.get('/result',    loadUser, getResult);

module.exports = router;
