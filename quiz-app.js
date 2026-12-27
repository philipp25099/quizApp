const questions = [
  {
    id: 1,
    question: "was ist die Hauptstadt von Deutschland?",
    answers: [
      {
        id: "a",
        text: "München",
        correct: false,
      },

      {
        id: "b",
        text: "Berlin",
        correct: true,
      },

      {
        id: "c",
        text: "Bremen",
        correct: false,
      },

      {
        id: "d",
        text: "Hamburg",
        correct: false,
      },
    ],
  },

  {
    id: 2,
    question: "was ist die Hauptstadt von Frankreich?",
    answers: [
      {
        id: "a",
        text: "Lyon",
        correct: false,
      },

      {
        id: "b",
        text: "Marseille",
        correct: false,
      },

      {
        id: "c",
        text: "Paris",
        correct: true,
      },

      {
        id: "d",
        text: "Bordeaux",
        correct: false,
      },
    ],
  },
  {
    id: 3,
    question: "was ist die Hauptstadt von Italien?",
    answers: [
      {
        id: "a",
        text: "Bari",
        correct: false,
      },

      {
        id: "b",
        text: "Rom",
        correct: true,
      },

      {
        id: "c",
        text: "Florenz",
        correct: false,
      },

      {
        id: "d",
        text: "Neapel",
        correct: false,
      },
    ],
  },
  {
    id: 4,
    question: "was ist die Hauptstadt von Dänemark?",
    answers: [
      {
        id: "a",
        text: "Billund",
        correct: false,
      },

      {
        id: "b",
        text: "Kopenhagen",
        correct: true,
      },

      {
        id: "c",
        text: "Randers",
        correct: false,
      },

      {
        id: "d",
        text: "Skagen",
        correct: false,
      },
    ],
  },
];
const container = document.getElementById("quiz-content");
const progressEl = document.getElementById("quiz-progress");
const btnSolution = document.getElementById("quiz-solution-button");
const btnNext = document.getElementById("quiz-next-button");

let currentIndex = -1;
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

function updateFooterButtons() {
  btnSolution.disabled = isAnswered || currentIndex >= questions.length;
  btnNext.disabled = !isAnswered && currentIndex < questions.length;
  btnNext.textContent =
    currentIndex === questions.length - 1 ? "Ergebnis" : "Weiter";
}

function getCorrectAnswer(question) {
  return question.answers.find((a) => a.correct);
}

function renderQuestion(question) {
  container.replaceChildren();
  progressEl.textContent = `Frage ${currentIndex + 1} von ${questions.length} · Punkte: ${score}`;

  const wrapper = document.createElement("div");
  wrapper.className = "quiz__question";

  const title = document.createElement("h2");
  title.className = "quiz__question-title";
  title.textContent = question.question;

  const status = document.createElement("p");
  status.className = "quiz__status";
  status.textContent = "Wähle eine Antwort:";

  const answersGrid = document.createElement("div");
  answersGrid.className = "quiz__answers";

  shuffle(question.answers).forEach((answer) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz__answer";
    btn.dataset.answerId = answer.id;
    btn.textContent = answer.text;
    btn.addEventListener("click", () => validate(answer.id, btn));
    answersGrid.appendChild(btn);
  });

  wrapper.append(title, status, answersGrid);
  container.appendChild(wrapper);
  updateFooterButtons();
}

function renderSummary() {
  container.replaceChildren();
  progressEl.textContent = "Quiz abgeschlossen";

  const wrapper = document.createElement("div");
  wrapper.className = "quiz__question";

  const title = document.createElement("h2");
  title.className = "quiz__question-title";
  title.textContent = `Dein Ergebnis: ${score} von ${questions.length} Punkten`;

  wrapper.appendChild(title);
  container.appendChild(wrapper);

  btnSolution.disabled = true;
  btnNext.disabled = false;
  btnNext.textContent = "Nochmal spielen";
}

function lockAnswers() {
  container.querySelectorAll(".quiz__answer").forEach((btn) => {
    btn.disabled = true;
  });
}

function validate(answerId, clickedBtn) {
  if (isAnswered) return;
  isAnswered = true;
  lockAnswers();

  const correctAnswer = getCorrectAnswer(questions[currentIndex]);
  const correctBtn = container.querySelector(
    `[data-answer-id="${correctAnswer.id}"]`,
  );
  const status = container.querySelector(".quiz__status");

  if (answerId === correctAnswer.id) {
    score++;
    clickedBtn.classList.add("quiz__answer--correct");
    status.textContent = "Richtig!";
  } else {
    clickedBtn.classList.add("quiz__answer--incorrect");
    correctBtn?.classList.add("quiz__answer--correct");
    status.textContent = `Falsch – richtig ist ${correctAnswer.text}.`;
  }

  progressEl.textContent = `Frage ${currentIndex + 1} von ${questions.length} · Punkte: ${score}`;
  updateFooterButtons();
}

function showSolution() {
  if (isAnswered || currentIndex >= questions.length) return;
  isAnswered = true;
  lockAnswers();

  const correctAnswer = getCorrectAnswer(questions[currentIndex]);
  const correctBtn = container.querySelector(
    `[data-answer-id="${correctAnswer.id}"]`,
  );
  const status = container.querySelector(".quiz__status");

  correctBtn?.classList.add("quiz__answer--correct");
  status.textContent = `Lösung: ${correctAnswer.text}`;
  updateFooterButtons();
}

function nextQuestion() {
  currentIndex++;

  if (currentIndex >= questions.length) {
    if (currentIndex === questions.length) {
      renderSummary();
      return;
    }
    currentIndex = 0;
    score = 0;
  }

  isAnswered = false;
  renderQuestion(questions[currentIndex]);
}

btnSolution.addEventListener("click", showSolution);
btnNext.addEventListener("click", nextQuestion);

nextQuestion();
