const newData = localStorage.getItem("question");
const questions = newData ? JSON.parse(newData) : [];
console.log(questions);

const timer = document.getElementById("time");
const quesionTitle = document.getElementById("questionTitle");
const btnsAnswer = document.querySelectorAll(".answer-option");
const newQuestionbtn = document.getElementById("newQuestion");
const questionCounter = document.getElementById("questionCounter");

let score = Number(sessionStorage.getItem("score") || 0);
let currectQuestionIndex = Number(sessionStorage.getItem("questionIndex") || 0);
let timeLeft = Number(
  sessionStorage.getItem("timeLeft") || sessionStorage.getItem("quizTime"),
);
timer.textContent = timeLeft;

function startTimer() {
  const time = setInterval(() => {
    timeLeft--;
    sessionStorage.setItem("timeLeft", timeLeft);
    timer.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(time);
      window.location.replace("resaltPage.html");
    }
  }, 1000);
}
startTimer();

function shuffleQuestion(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

history.pushState(null, "", location.href);
window.addEventListener("popstate", () => {
  history.pushState(null, "", location.href);
});

const currectAnswer = btnsAnswer.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.textContent === questions[currectQuestionIndex].correct_answer) {
      btn.classList.add("correct");
    } else {
      btn.classList.add("wrong");
    }

    btnsAnswer.forEach((answer) => {
      answer.disabled = true;
    });

    if (btn.textContent === questions[currectQuestionIndex].correct_answer) {
      score++;
    }
    sessionStorage.setItem("score", score);
  });
});

newQuestionbtn.addEventListener("click", () => {
  if (currectQuestionIndex < questions.length - 1) {
    currectQuestionIndex++;
    sessionStorage.setItem("questionIndex", currectQuestionIndex);

    location.reload();
  } else {
    window.location.replace("resaltPage.html");
  }

});

timer.textContent = timeLeft;

function showQuestion() {
  let currentQuestion = questions[currectQuestionIndex];

  quesionTitle.textContent = currentQuestion.question;

  questionCounter.textContent = `${currectQuestionIndex + 1} / ${questions.length}`;

  const answerQuestion = [
    ...currentQuestion.incorrect_answers,
    currentQuestion.correct_answer,
  ];

  const randomAnswer = shuffleQuestion([...answerQuestion]);

  btnsAnswer.forEach((btn, index) => {
    btn.textContent = randomAnswer[index];

    btn.disabled = false;
    btn.classList.remove("correct", "wrong");
  });
}
showQuestion();
