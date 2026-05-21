
const quizData = require('../config/quizData');
const Score    = require('../models/Score');


const getQuiz = (req, res) => {
  const categories = Object.entries(quizData).map(([key, val]) => ({
    key, label: val.label, icon: val.icon,
    totalQuestions: val.questions.length,
  }));
  res.render('quiz', { categories });
};


const getQuizCategory = (req, res) => {
  const { category } = req.params;
  if (!quizData[category])
    return res.status(404).render('404', { message: `Category '${category}' not found` });

  const questions = quizData[category].questions;
  res.render('play', {
    category,
    categoryLabel: quizData[category].label,
    categoryIcon: quizData[category].icon,
    questions: JSON.stringify(questions),
    totalQuestions: questions.length,
  });
};


const getResult = (req, res) => {
  res.render('result', { result: null });
};


const apiGetCategories = (req, res) => {
  const categories = Object.entries(quizData).map(([key, val]) => ({
    key, label: val.label, icon: val.icon,
    totalQuestions: val.questions.length,
  }));
  res.json({ success: true, categories });
};


const apiGetQuizByCategory = (req, res) => {
  const { category } = req.params;
  if (!quizData[category])
    return res.status(404).json({ success: false, message: `Category '${category}' not found` });

  const questions = quizData[category].questions;
  res.json({
    success: true,
    category: quizData[category].label,
    totalQuestions: questions.length,
    questions,
  });
};


const apiSubmitQuiz = async (req, res) => {
  try {
    const { category, answers } = req.body;
    if (!category || !answers || !Array.isArray(answers))
      return res.status(400).json({ success: false, message: 'category and answers are required' });

    if (!quizData[category])
      return res.status(404).json({ success: false, message: `Category '${category}' not found` });

    const questions = quizData[category].questions;
    let score = 0;
    const results = questions.map((q, i) => {
      const isCorrect = answers[i] === q.answer;
      if (isCorrect) score++;
      return {
        question: q.q,
        yourAnswer: q.options[answers[i]] || 'Not answered',
        correctAnswer: q.options[q.answer],
        isCorrect,
      };
    });

    const percentage = Math.round((score / questions.length) * 100);

    const newScore = new Score({
      userEmail: req.user ? req.user.email : 'guest',
      category, score,
      total: questions.length,
      percentage,
    });
    await newScore.save();

    res.json({ success: true, score, total: questions.length, percentage, results });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};


const apiGetMyScores = async (req, res) => {
  try {
    if (!req.user)
      return res.status(401).json({ success: false, message: 'Login required to view scores' });

    const scores = await Score.find({ userEmail: req.user.email })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ success: true, scores });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getQuiz, getQuizCategory, getResult,
  apiGetCategories, apiGetQuizByCategory, apiSubmitQuiz, apiGetMyScores,
};
