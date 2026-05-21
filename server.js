


require('dotenv').config();

const http       = require('http');
const path       = require('path');
const express    = require('express');
const cookieParser = require('cookie-parser');
const passport   = require('./config/passport');
const connectDB  = require('./config/db');


const pageRoutes = require('./routes/index');
const authRoutes = require('./routes/authRoutes');
const quizRoutes = require('./routes/quizRoutes');

const app  = express();
const PORT = process.env.PORT || 3000;


connectDB();


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(express.static(path.join(__dirname, 'public')));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());


app.use('/',         pageRoutes);
app.use('/auth',     authRoutes);
app.use('/api/quiz', quizRoutes);


app.use((req, res) => {
  res.status(404).render('404', { message: 'Page not found' });
});


app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);
  res.status(500).render('404', { message: err.message || 'Internal server error' });
});


const server = http.createServer(app);
server.listen(PORT, () => {
  console.log(`🚀 QuizIQ running at http://localhost:${PORT}`);
});
