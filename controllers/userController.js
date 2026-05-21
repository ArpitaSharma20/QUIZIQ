
const Score = require('../models/Score');


const getHome = (req, res) => {
  res.render('home');
};


const getAbout = (req, res) => {
  res.render('about');
};


const getDashboard = async (req, res) => {
  try {
    const scores = await Score.find({ userEmail: req.user.email })
      .sort({ createdAt: -1 })
      .limit(20);

    const avg = scores.length
      ? Math.round(scores.reduce((s, r) => s + r.percentage, 0) / scores.length)
      : 0;
    const best = scores.length ? Math.max(...scores.map(r => r.percentage)) : 0;

    res.render('dashboard', { scores, avg, best });
  } catch (err) {
    res.render('dashboard', { scores: [], avg: 0, best: 0 });
  }
};

module.exports = { getHome, getAbout, getDashboard };
