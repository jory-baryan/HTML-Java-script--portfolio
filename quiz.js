let questions = [];
let currentQuestionIndex = 0;
let score = 0;

function generateQuestions() {
  questions = [];

  for (let i = 0; i < 10; i++) {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;

    let operators = ["+", "-", "*"];
    let operator = operators[Math.floor(Math.random() * operators.length)];
    let correctAnswer = 0;

    switch (operator) {
      case "+":
        correctAnswer = num1 + num2;
        break;
      case "-":
        correctAnswer = num1 - num2;
        break;
      case "*":
        correctAnswer = num1 * num2;
        break;
    }

    questions.push({
      question: `What is ${num1} ${operator} ${num2}?`,
      answer: correctAnswer
    });
  }
}

function showQuestion() {
  const questionElement = document.getElementById("question");
  const counterElement = document.getElementById("question-counter");
  const answerInput = document.getElementById("answer");
  const feedbackElement = document.getElementById("quiz-feedback");
  const quizBox = document.getElementById("quiz-box");

  if (!questionElement || !counterElement || !answerInput || !feedbackElement || !quizBox) return;

  if (currentQuestionIndex < questions.length) {
    counterElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionElement.textContent = questions[currentQuestionIndex].question;
    answerInput.value = "";
    feedbackElement.textContent = "";
  } else {
    quizBox.innerHTML = `
      <h2 class="quiz-result-title">Quiz Finished!</h2>
      <p class="quiz-result-score">Your Score: ${score} / ${questions.length}</p>
      <div class="quiz-buttons">
        <button class="btn hero-btn" onclick="restartQuiz()">Try Again</button>
      </div>
    `;
  }
}

function submitAnswer() {
  const answerInput = document.getElementById("answer");
  const feedbackElement = document.getElementById("quiz-feedback");

  if (!answerInput || !feedbackElement) return;

  const userAnswer = answerInput.value.trim();

  if (userAnswer === "") {
    feedbackElement.textContent = "Please enter an answer first.";
    feedbackElement.className = "quiz-feedback error-message";
    return;
  }

  if (parseInt(userAnswer) === questions[currentQuestionIndex].answer) {
    score++;
    feedbackElement.textContent = "Correct!";
    feedbackElement.className = "quiz-feedback success-message";
  } else {
    feedbackElement.textContent = `Wrong! Correct answer: ${questions[currentQuestionIndex].answer}`;
    feedbackElement.className = "quiz-feedback error-message";
  }

  currentQuestionIndex++;

  setTimeout(() => {
    showQuestion();
  }, 900);
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  generateQuestions();

  const quizBox = document.getElementById("quiz-box");
  quizBox.innerHTML = `
    <p id="question-counter" class="question-counter"></p>
    <h2 id="question" class="quiz-question"></h2>

    <input type="number" id="answer" class="quiz-input" placeholder="Enter your answer">

    <div class="quiz-buttons">
      <button class="btn hero-btn" onclick="submitAnswer()">Submit Answer</button>
    </div>

    <p id="quiz-feedback" class="quiz-feedback"></p>
  `;

  showQuestion();
}

window.onload = function () {
  generateQuestions();
  showQuestion();
};