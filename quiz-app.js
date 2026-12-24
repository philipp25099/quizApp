const questions = [
  {
    id: 1,
    question: "Was ist die Hauptstadt von Deutschland?",
    answers: [
      { id: "a", text: "München", correct: false },
      { id: "b", text: "Berlin", correct: true },
      { id: "c", text: "Bremen", correct: false },
      { id: "d", text: "Hamburg", correct: false },
    ],
  },
  {
    id: 2,
    question: "Was ist die Hauptstadt von Frankreich?",
    answers: [
      { id: "a", text: "Lyon", correct: false },
      { id: "b", text: "Marseille", correct: false },
      { id: "c", text: "Paris", correct: true },
      { id: "d", text: "Bordeaux", correct: false },
    ],
  },
  {
    id: 3,
    question: "Was ist die Hauptstadt von Italien?",
    answers: [
      { id: "a", text: "Bari", correct: false },
      { id: "b", text: "Rom", correct: true },
      { id: "c", text: "Florenz", correct: false },
      { id: "d", text: "Neapel", correct: false },
    ],
  },
  {
    id: 4,
    question: "Was ist die Hauptstadt von Dänemark?",
    answers: [
      { id: "a", text: "Billund", correct: false },
      { id: "b", text: "Kopenhagen", correct: true },
      { id: "c", text: "Randers", correct: false },
      { id: "d", text: "Skagen", correct: false },
    ],
  },
];

const container = document.getElementById("dislay-question"); // ggf. auf "display-question" anpassen
let currentIndex = -1;
let currentQuestion = null;
let isAnswered = false;
let score = 0;

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderQuestion(question) {
  container.replaceChildren();

  const wrapper = document.createElement("div");
  wrapper.className = "question";

  const title = document.createElement("h1");
  title.className = "questionTitle";
  title.textContent = `${currentIndex + 1}/${questions.length}: ${question.question}`;

  const status = document.createElement("p");
  status.id = "quiz-status";
  status.setAttribute("aria-live", "polite");
  status.textContent = `Punkte: ${score}`;

  const answersGrid = document.createElement("div");
  answersGrid.className = "questionAnswers";

  shuffle(question.answers).forEach((answer) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer";
    btn.dataset.answerId = answer.id;
    btn.textContent = answer.text;
    btn.addEventListener("click", () => validate(answer.id, btn));
    answersGrid.appendChild(btn);
  });

  wrapper.append(title, status, answersGrid);
  container.appendChild(wrapper);
}

function lockAnswers() {
  container.querySelectorAll(".answer").forEach((btn) => {
    btn.disabled = true;
  });
}

function validate(answerId, clickedBtn) {
  if (isAnswered || !currentQuestion) return;
  isAnswered = true;
  lockAnswers();

  const correctAnswer = currentQuestion.answers.find((a) => a.correct);
  const correctBtn = container.querySelector(`[data-answer-id="${correctAnswer.id}"]`);
  const status = document.getElementById("quiz-status");

  if (answerId === correctAnswer.id) {
    score++;
    clickedBtn.classList.add("correct");
    status.textContent = `Richtig! Punkte: ${score}/${questions.length}`;
  } else {
    clickedBtn.classList.add("incorrect");
    correctBtn?.classList.add("correct");
    status.textContent = `Falsch – richtig ist ${correctAnswer.text}. Punkte: ${score}/${questions.length}`;
  }
}

function showSolution() {
  if (!currentQuestion || isAnswered) return;
  isAnswered = true;
  lockAnswers();

  const correctAnswer = currentQuestion.answers.find((a) => a.correct);
  const correctBtn = container.querySelector(`[data-answer-id="${correctAnswer.id}"]`);
  const status = document.getElementById("quiz-status");

  correctBtn?.classList.add("correct");
  status.textContent = `Lösung: ${correctAnswer.text}`;
}

function nextQuestion() {
  isAnswered = false;
  currentIndex = (currentIndex + 1) % questions.length;
  if (currentIndex === 0) score = 0;

  currentQuestion = questions[currentIndex];
  renderQuestion(currentQuestion);
}

nextQuestion();