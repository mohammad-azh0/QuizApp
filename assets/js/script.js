import questions from "./../backend/questions.json" with { type: "json" };
import quiz from "./../backend/quiz.json" with { type: "json" };
console.log(quiz);
console.log(questions);

const questionTest = [...questions, ...quiz];

const selectCategory = document.getElementById("selectCategory");
const selectNumberQuestion = document.getElementById("selectNumberQuestion");
const questionCount = Number(selectNumberQuestion.value);
const selectDifficulty = document.getElementById("selectDifficulty");
const quizTime = document.getElementById("questionTime");
const startQuizBtn = document.getElementById("quiz-start");

function shuffleQuestion(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

startQuizBtn.addEventListener("click", () => {
  const questionCount = Number(selectNumberQuestion.value);

  const filteredCategory = questionTest.filter((item) => {
    return selectCategory.value === item.category;
  });

  const filtereddifficulty = filteredCategory.filter((d) => {
    return selectDifficulty.value === d.difficulty;
  });

  shuffleQuestion(filtereddifficulty);

  const filteredNumberQuestion = filtereddifficulty.slice(0, questionCount);

  if (filteredNumberQuestion.length === 0) {
    alert("سؤالی یافت نشد!");
    return;
  }

  const selectedTime = Number(quizTime.value);

  sessionStorage.setItem("quizTime", selectedTime);
  localStorage.setItem("question", JSON.stringify(filteredNumberQuestion));
  sessionStorage.setItem("questionIndex", 0);
  sessionStorage.setItem("score", 0);
  sessionStorage.removeItem("timeLeft");
  skelettion();
});

function skelettion() {
  startQuizBtn.classList.add("processing");
  startQuizBtn.textContent = "Pracessing..."; 

  const timer = setInterval(() => {
    window.location.href = "./assets/page/questionPage.html";
  }, 5000);
}
