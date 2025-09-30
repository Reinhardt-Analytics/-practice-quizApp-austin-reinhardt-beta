/* EconoQuest: Finance & Economics Quiz
   - Single-question flow with radio options
   - Feedback after selection, Next button to advance
   - Score and results screen, Restart
*/

// ====== Data ======
const QUESTIONS = [
  {
    q: "What is the main purpose of a budget?",
    choices: [
      "To track expenses and plan spending",
      "To pay taxes",
      "To increase debt",
      "To invest in stocks only"
    ],
    correctIndex: 0
  },
  {
    q: "Which of the following is considered a liability?",
    choices: ["Savings account", "Mortgage loan", "Stocks owned", "Monthly income"],
    correctIndex: 1
  },
  {
    q: "What does GDP stand for?",
    choices: [
      "Gross Domestic Product",
      "Government Debt Policy",
      "General Development Plan",
      "Global Distribution Program"
    ],
    correctIndex: 0
  },
  {
    q: "What is inflation?",
    choices: [
      "A rise in overall price levels",
      "A fall in wages",
      "A tax increase",
      "A government subsidy"
    ],
    correctIndex: 0
  },
  {
    q: "Which investment is generally considered the least risky?",
    choices: ["Stocks", "Bonds", "Real estate", "Lottery tickets"],
    correctIndex: 1
  },
  {
    q: "What is opportunity cost?",
    choices: [
      "The money spent on an item",
      "The value of the next best alternative forgone",
      "The profit from an investment",
      "The cost of borrowing money"
    ],
    correctIndex: 1
  },
  {
    q: "A “bull market” refers to:",
    choices: ["Rising stock prices", "Falling stock prices", "Stable stock prices", "Currency exchange rates"],
    correctIndex: 0
  },
  {
    q: "Which of the following is a fixed expense?",
    choices: ["Rent payment", "Utility bill", "Groceries", "Entertainment"],
    correctIndex: 0
  }
];

// ====== Elements ======
const yearEl = document.getElementById("year");
const questionTextEl = document.getElementById("questionText");
const optionsFieldset = document.getElementById("optionsFieldset");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const resultsSection = document.getElementById("results");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");
const quizCard = document.getElementById("quizCard");

// ====== State ======
let index = 0;
let score = 0;
let locked = false;

// ====== Init ======
yearEl.textContent = new Date().getFullYear();
renderQuestion();
wireControls();

// ====== Functions ======
function wireControls() {
  nextBtn.addEventListener("click", handleNext);
  restartBtn.addEventListener("click", restart);
}

function renderQuestion() {
  const total = QUESTIONS.length;
  const current = QUESTIONS[index];

  // Update progress
  const percent = Math.round((index / total) * 100);
  progressBar.style.width = `${percent}%`;

  // Set question text
  questionTextEl.textContent = `${index + 1}. ${current.q}`;

  // Reset UI
  optionsFieldset.innerHTML = "";
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.disabled = true;
  locked = false;

  // Create radio options
  current.choices.forEach((text, i) => {
    const id = `q${index}_opt${i}`;

    const wrapper = document.createElement("label");
    wrapper.className = "option";
    wrapper.setAttribute("for", id);

    const input = document.createElement("input");
    input.type = "radio";
    input.name = `q${index}`;
    input.id = id;
    input.value = i;

    const span = document.createElement("span");
    span.className = "option-label";
    span.textContent = text;

    wrapper.appendChild(input);
    wrapper.appendChild(span);
    optionsFieldset.appendChild(wrapper);

    input.addEventListener("change", () => handleAnswer(i));
  });

  // Button text on last question
  nextBtn.textContent = index === total - 1 ? "See Results" : "Next Question";
}

function handleAnswer(choiceIndex) {
  if (locked) return;
  locked = true;

  const correct = QUESTIONS[index].correctIndex === choiceIndex;
  if (correct) {
    score++;
    feedbackEl.textContent = "Correct!";
    feedbackEl.className = "feedback feedback--correct";
  } else {
    const correctText = QUESTIONS[index].choices[QUESTIONS[index].correctIndex];
    feedbackEl.textContent = `Not quite. Correct answer: ${correctText}`;
    feedbackEl.className = "feedback feedback--wrong";
  }

  // Disable radios after selection
  optionsFieldset.querySelectorAll('input[type="radio"]').forEach(r => r.disabled = true);
  nextBtn.disabled = false;
}

function handleNext() {
  index++;
  if (index >= QUESTIONS.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  // Fill progress to 100%
  progressBar.style.width = "100%";

  quizCard.classList.add("hidden");
  resultsSection.classList.remove("hidden");

  scoreText.textContent = `You scored ${score} out of ${QUESTIONS.length}.`;
}

function restart() {
  index = 0;
  score = 0;
  quizCard.classList.remove("hidden");
  resultsSection.classList.add("hidden");
  renderQuestion();
}
