const quizData = {
  science: {
    label: "Science", icon: "🔬",
    questions: [
      { id: 1, q: "What is the chemical symbol for Gold?", options: ["Go", "Gd", "Au", "Ag"], answer: 2 },
      { id: 2, q: "What planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
      { id: 3, q: "What is the speed of light (approx)?", options: ["150,000 km/s", "300,000 km/s", "450,000 km/s", "600,000 km/s"], answer: 1 },
      { id: 4, q: "Which element has atomic number 1?", options: ["Helium", "Oxygen", "Carbon", "Hydrogen"], answer: 3 },
      { id: 5, q: "DNA stands for?", options: ["Deoxyribonucleic Acid", "Dinitrogen Acid", "Dinucleic Acid", "Deoxynitric Acid"], answer: 0 },
    ],
  },
  history: {
    label: "History", icon: "📜",
    questions: [
      { id: 1, q: "In what year did World War II end?", options: ["1943", "1944", "1945", "1946"], answer: 2 },
      { id: 2, q: "Who was the first President of the USA?", options: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"], answer: 2 },
      { id: 3, q: "The Great Wall of China was primarily built to protect against?", options: ["Floods", "Mongol invasions", "Pirates", "Earthquakes"], answer: 1 },
      { id: 4, q: "Which empire was ruled by Julius Caesar?", options: ["Greek Empire", "Ottoman Empire", "Roman Empire", "Persian Empire"], answer: 2 },
      { id: 5, q: "The French Revolution began in?", options: ["1776", "1789", "1799", "1815"], answer: 1 },
    ],
  },
  tech: {
    label: "Technology", icon: "💻",
    questions: [
      { id: 1, q: "What does 'HTTP' stand for?", options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Path", "None"], answer: 0 },
      { id: 2, q: "Who founded Apple Inc.?", options: ["Bill Gates", "Elon Musk", "Steve Jobs", "Mark Zuckerberg"], answer: 2 },
      { id: 3, q: "What language is used for web styling?", options: ["Python", "HTML", "CSS", "JavaScript"], answer: 2 },
      { id: 4, q: "What does 'CPU' stand for?", options: ["Core Processing Unit", "Central Processing Unit", "Computer Processing Unit", "Control Processing Unit"], answer: 1 },
      { id: 5, q: "Which company created React?", options: ["Google", "Apple", "Microsoft", "Meta"], answer: 3 },
    ],
  },
};

module.exports = quizData;