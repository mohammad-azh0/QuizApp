const score = Number(sessionStorage.getItem("score") || 0);
const questions = JSON.parse(localStorage.getItem("question") || "[]");
const totalQuestions = questions.length;
const wrongAnswers = totalQuestions - score;
const percentage = totalQuestions > 0? Math.round((score / totalQuestions) * 100): 0;

const percentageEl = document.getElementById("percentage");
const scoreEl = document.getElementById("number-score");
const total = document.getElementById("numberTotal");
const correct = document.getElementById("numberCorrect");
const wrong = document.getElementById("numberWrong");
const tryAginBtn = document.getElementById("try-Agin");
const backHomeBtn = document.getElementById("back-home");

percentageEl.textContent = `% ${percentage}`;
scoreEl.textContent = `${score} / ${totalQuestions}`;
total.textContent = totalQuestions;
wrong.textContent = wrongAnswers;
correct.textContent = score;

backHomeBtn.addEventListener("click", ()=> {
      window.location.href = "./../../index.html";
});

tryAginBtn.addEventListener("click", () => {
  sessionStorage.setItem("score", 0);
  sessionStorage.setItem("questionIndex", 0);
  sessionStorage.removeItem("timeLeft");

  window.location.href = "./../page/questionPage.html";
});
