// Sample quiz data (add your full questions here)
const quizData = {
  math: [
    {
      question: "What is 5 + 3?",
      options: ["6", "8", "9", "7"],
      answer: "8"
    },
    {
      question: "What is 10 ÷ 2?",
      options: ["4", "5", "6", "8"],
      answer: "5"
    },
    {
      question: "Which number is even?",
      options: ["3", "7", "8", "5"],
      answer: "8"
    },
    {
      question: "Solve: 2x + 3 = 9. What is x?",
      options: ["2", "3", "4", "1"],
      answer: "3"
    },
    {
      question: "What is the area of a circle with radius 3?",
      options: ["9π", "6π", "12π", "3π"],
      answer: "9π"
    } 
  ],

  science: [
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Venus", "Mars", "Jupiter"],
      answer: "Mars"
    },
    {
      question: "Water freezes at what temperature?",
      options: ["0°C", "100°C", "10°C", "50°C"],
      answer: "0°C"
    },
    {
      question: "Which gas do plants need for photosynthesis?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
      answer: "Carbon Dioxide"
    },
    {
      question: "What is the chemical symbol for Sodium?",
      options: ["Na", "So", "S", "Sn"],
      answer: "Na"
    },
    {
      question: "Which law states that for every action there is an equal and opposite reaction?",
      options: [
        "Newton's 1st Law",
        "Newton's 2nd Law",
        "Newton's 3rd Law",
        "Ohm's Law"
      ],
      answer: "Newton's 3rd Law"
    }  
  ],
  computers: [
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Control Panel Unit",
        "Central Programming Unit",
        "Computer Primary Unit"
      ],
      answer: "Central Processing Unit"
    },
    {
      question: "Which device is used to click on screen items?",
      options: ["Keyboard", "Scanner", "Mouse", "Printer"],
      answer: "Mouse"
    },
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HighText Machine Language",
        "HyperTool Markup Language",
        "Home Tool Markup Language"
      ],
      answer: "HyperText Markup Language"
    },
    {
      question: "Which language is used to style web pages?",
      options: ["HTML", "JQuery", "CSS", "XML"],
      answer: "CSS"
    }
  ],
};

let selectedSubject = null;
let currentQuestionIndex = 0;
let score = 0;

const quizBox = document.getElementById("quiz");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressBar = document.getElementById("progress-bar");

function selectSubject(subject) {
  selectedSubject = subject;
  currentQuestionIndex = 0;
  score = 0;

  // Show quiz box
  quizBox.classList.remove("hidden");

  // Clear subjects buttons container to avoid re-selecting
  // (optional: you can disable buttons instead)
  document.querySelector(".subjects").style.display = "none";

  loadQuestion();
}

function loadQuestion() {
  const questions = quizData[selectedSubject];
  if (!questions || currentQuestionIndex >= questions.length) {
    showScore();
    return;
  }

  const currentQ = questions[currentQuestionIndex];
  questionEl.textContent = currentQ.question;

  // Clear previous options
  optionsEl.innerHTML = "";

  // Create buttons for options
  currentQ.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(option));
    optionsEl.appendChild(button);
  });

  // Update progress bar
  const progressPercent = (currentQuestionIndex / questions.length) * 100;
  progressBar.style.width = progressPercent + "%";
}

function selectAnswer(selectedOption) {
  const correctAnswer = quizData[selectedSubject][currentQuestionIndex].answer;

  if (selectedOption === correctAnswer) {
    score++;
  }

  currentQuestionIndex++;
  loadQuestion();
}

function showScore() {
  // Update progress bar to 100%
  progressBar.style.width = "100%";

  quizBox.innerHTML = `
    <h2>Your Score: ${score} / ${quizData[selectedSubject].length}</h2>
    <button onclick="restartQuiz()">Restart Quiz</button>
  `;
}

function restartQuiz() {
  // Reset UI to select subject
  quizBox.classList.add("hidden");
  document.querySelector(".subjects").style.display = "flex";
  score = 0;
  currentQuestionIndex = 0;
  selectedSubject = null;
}


