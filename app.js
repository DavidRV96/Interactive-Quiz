const quizData = [
  {
    question: "What is the Capital of Virginia?",
    options: ["Richmond", "Virginia Beach", "Norfolk", "Charlottesville"],
    answer: 0,
  },
  {
    question: "What is the Capital of Texas?",
    options: ["Houston", "Dallas", "Austin", "San Antonio"],
    answer: 2,
  },
  {
    question: "What is Sacremento the Capital of?",
    options: ["California", "Oregon", "Nevada", "Arizona"],
    answer: 0,
  },
  {
    question: "What is Olympia the Capital of?",
    options: ["Washington", "Oregon", "Idaho", "Montana"],
    answer: 0,
  },
];

let currentQuestionIndex = 0;
let score = 0;

const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");
const quizContainer = document.getElementById("quiz-container");
const scoreContainer = document.getElementById("score-container");
const scoreText = document.getElementById("score");
const restartButton = document.getElementById("restart-button");

function loadQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];

  questionContainer.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";
  nextButton.style.display = "none";

  currentQuestion.options.forEach((option, index) => {
    const optionButton = document.createElement("button");
    optionButton.textContent = option;

    optionButton.addEventListener("click", () => selectOption(index));

    optionsContainer.appendChild(optionButton);
  });
}

function selectOption(selectedIndex) {
  const currentQuestion = quizData[currentQuestionIndex];
  const optionButtons = optionsContainer.querySelectorAll("button");

  optionButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && index !== currentQuestion.answer) {
      button.classList.add("incorrect");
    }
  });

  if (selectedIndex === currentQuestion.answer) {
    score++;
  }

  nextButton.style.display = "inline-block";
}

function showScore() {
  quizContainer.classList.add("hidden");
  scoreContainer.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${quizData.length}!`;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;

  scoreContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");

  loadQuestion();
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showScore();
  }
});

restartButton.addEventListener("click", restartQuiz);

loadQuestion();
