
const express = require('express');
const router  = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const {
  apiGetCategories,
  apiGetQuizByCategory,
  apiSubmitQuiz,
  apiGetMyScores,
} = require('../controllers/quizController');

router.get('/',           apiGetCategories);
router.get('/scores/me',  verifyToken, apiGetMyScores);
router.get('/:category',  apiGetQuizByCategory);
router.post('/submit',    verifyToken, apiSubmitQuiz);

module.exports = router;
