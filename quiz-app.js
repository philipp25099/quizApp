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
        text: "Rome",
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
let curentQuestion;
let curentQuestionPointer = -1;

function questionsRandom(question) {
  const questionDiv = document.createElement("div");
  questionDiv.id = question.id;
  questionDiv.classList.add("question");

  const questionTitle = document.createElement("h1");
  questionTitle.classList.add("questionTitle");

  questionTitle.appendChild(document.createTextNode(question.question));

  const questionAnswers = document.createElement("div");
  questionAnswers.classList.add("questionAnswers");

  const answersCopy = [];
  question.answers.forEach((answer) => {
    answersCopy.push(answer);
  });

  while (answersCopy.length > 0) {
    const randomPointer = Math.floor(Math.random() * answersCopy.length);

    const answer = answersCopy.splice(randomPointer, 1)[0];
    const answersDiv = document.createElement("button");
    answersDiv.id = answer.id;
    answersDiv.setAttribute("onclick", `validate('${answer.id}')`);
    answersDiv.classList.add("answer");
    answersDiv.appendChild(document.createTextNode(answer.text));
    questionAnswers.appendChild(answersDiv);
  }

  questionDiv.appendChild(questionTitle);
  questionDiv.appendChild(questionAnswers);

  document.getElementById("dislay-question").appendChild(questionDiv);
}
let isAnswered = false;

function nextQuestion() {
  isAnswered = false; // Für die neue Frage wieder freigeben

  if (curentQuestion) {
    document.getElementById(String(curentQuestion.id)).remove();
  }

  if (curentQuestionPointer + 1 < questions.length) {
    curentQuestionPointer++;
  } else {
    curentQuestionPointer = 0;
  }

  curentQuestion = questions[curentQuestionPointer];
  questionsRandom(curentQuestion);
}

function validate(answerId) {
  if (isAnswered) return; // Weitere Klicks ignorieren
  isAnswered = true;

  const correctAnswer = curentQuestion.answers.find((answer) => {
    return answer.correct;
  });

  if (correctAnswer.id === answerId) {
    alert("richtig");
    document.getElementById(answerId).classList.add("correct");
  } else {
    alert("falsch");
    document.getElementById(answerId).classList.add("incorrect");
    document.getElementById(correctAnswer.id).classList.add("correct");
  }
}

function showSolution() {
  if (!curentQuestion) return;
  isAnswered = true; // Sperrt Antworten, nachdem die Lösung gezeigt wurde

  const correctAnswer = curentQuestion.answers.find((answer) => {
    return answer.correct;
  });
  document.getElementById(correctAnswer.id).classList.add("correct");
}

// Erste Frage direkt beim Start laden:
nextQuestion();
