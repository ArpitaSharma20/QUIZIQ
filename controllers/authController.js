
const jwt  = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (user) =>
  jwt.sign(
    { id: user._id, email: user.email, name: user.name, profilePic: user.profilePic },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );


const getLogin = (req, res) => {
  if (req.user) return res.redirect('/');
  const error = req.query.error || null;
  res.render('login', { error, query: req.query });
};


const getSignup = (req, res) => {
  if (req.user) return res.redirect('/');
  res.render('signup', { error: null });
};


const postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.render('login', { error: 'Email and password are required', query: {} });

    const user = await User.findOne({ email, password });
    if (!user)
      return res.render('login', { error: 'Invalid email or password', query: {} });

    const token = generateToken(user);
    res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.redirect('/');
  } catch (err) {
    console.error('postLogin error:', err);
    res.render('login', { error: 'Server error. Please try again.', query: {} });
  }
};


const postSignup = async (req, res) => {
  try {
    const { name, email, password, confirm } = req.body;
    if (!name || !email || !password)
      return res.render('signup', { error: 'All fields are required' });
    if (password !== confirm)
      return res.render('signup', { error: "Passwords don't match" });
    if (password.length < 6)
      return res.render('signup', { error: 'Password must be at least 6 characters' });

    const existing = await User.findOne({ email });
    if (existing) {
      if (existing.googleId && !existing.password) {
        existing.password = password;
        if (name) existing.name = name;
        if (req.file) existing.profilePic = req.file.filename;
        await existing.save();
        return res.redirect('/login?success=Password set successfully! Please login.');
      }
      return res.render('signup', { error: 'Email already registered' });
    }

    const newUser = new User({
      name,
      email,
      password,
      profilePic: req.file ? req.file.filename : null,
    });
    await newUser.save();
    res.redirect('/login?success=Account created! Please login.');
  } catch (err) {
    console.error('postSignup error:', err);
    res.render('signup', { error: 'Server error. Please try again.' });
  }
};


const logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/');
};


const googleCallback = (req, res) => {
  const token = generateToken(req.user);
  res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.redirect('/');
};


const apiLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, message: 'Email and password are required' });

    const user = await User.findOne({ email, password });
    if (!user)
      return res.status(401).json({ success: false, message: 'Invalid email or password' });

    const token = generateToken(user);
    res.json({
      success: true,
      token,
      user: {
        id: user._id, name: user.name, email: user.email,
        profilePic: user.profilePic ? `/uploads/${user.profilePic}` : null,
      },
    });
  } catch (err) {
    console.error('apiLogin error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};


const apiSignup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: 'All fields are required' });

    const existing = await User.findOne({ email });
    if (existing) {
      if (existing.googleId && !existing.password) {
        existing.password = password;
        if (name) existing.name = name;
        if (req.file) existing.profilePic = req.file.filename;
        await existing.save();
        return res.status(200).json({ success: true, message: 'Password set successfully! Please login.' });
      }
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    const newUser = new User({
      name, email, password,
      profilePic: req.file ? req.file.filename : null,
    });
    await newUser.save();
    res.status(201).json({ success: true, message: 'Account created successfully! Please login.' });
  } catch (err) {
    console.error('apiSignup error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getLogin, getSignup, postLogin, postSignup, logout, googleCallback, apiLogin, apiSignup };
