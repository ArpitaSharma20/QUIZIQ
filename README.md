# QuizIQ — Express + EJS MVC

A full-stack quiz application built with **Express.js**, **EJS**, **MongoDB**, **JWT Auth**, and **Google OAuth**.

## Tech Stack
- **Backend**: Node.js, Express.js
- **View Engine**: EJS (Embedded JavaScript Templates)
- **Database**: MongoDB + Mongoose
- **Auth**: JWT (cookie-based) + Google OAuth 2.0
- **Styling**: Bootstrap 5 + Custom CSS (dark theme)
- **Architecture**: MVC (Models, Views, Controllers)

## Project Structure
```
quiziq-ejs/
├── config/
│   ├── db.js           — MongoDB connection
│   ├── passport.js     — Google OAuth strategy
│   └── quizData.js     — Quiz questions data
├── controllers/
│   ├── authController.js
│   ├── quizController.js
│   └── userController.js
├── middleware/
│   ├── authMiddleware.js
│   └── uploadMiddleware.js
├── models/
│   ├── User.js
│   └── Score.js
├── routes/
│   ├── index.js        — Page routes
│   ├── authRoutes.js   — Google OAuth + API auth
│   └── quizRoutes.js   — Quiz API
├── views/
│   ├── partials/
│   │   ├── head.ejs
│   │   ├── navbar.ejs
│   │   └── footer.ejs
│   ├── home.ejs
│   ├── about.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   ├── quiz.ejs
│   ├── play.ejs
│   ├── result.ejs
│   ├── dashboard.ejs
│   └── 404.ejs
├── public/
│   ├── css/style.css
│   ├── js/
│   ├── images/
│   └── uploads/
├── .env
├── server.js
└── package.json
```

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Make sure MongoDB is running
```bash
mongod
```

### 3. Configure `.env`
```
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
JWT_SECRET=your_jwt_secret
PORT=3000
```

### 4. Run the project
```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

### 5. Open in browser
```
http://localhost:3000
```

## Pages
| Route | Description |
|-------|-------------|
| `/` | Home page |
| `/about` | About page |
| `/login` | Login (form + Google OAuth) |
| `/signup` | Register with profile picture |
| `/quiz` | Category picker |
| `/quiz/:category` | Play quiz |
| `/result` | Quiz result |
| `/dashboard` | Score history (protected) |
| `/logout` | Clear session |

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/auth/login` | JSON login |
| POST | `/auth/signup` | JSON signup |
| GET | `/auth/google` | Google OAuth start |
| GET | `/api/quiz` | Get categories |
| GET | `/api/quiz/:category` | Get questions |
| POST | `/api/quiz/submit` | Submit answers |
| GET | `/api/quiz/scores/me` | Get my scores |
# QUIZIQ
