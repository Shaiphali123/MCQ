const quizData = {
  variables: [
    {
      question: "Which of the following is a valid variable name in Python?",
      options: ["2variable", "variable_2", "variable-2", "variable 2"],
      answer: "variable_2",
      explanation: "Variable names can't start with numbers or contain spaces/dashes."
    },
    {
      question: "What data type is the result of: type('10')?",
      options: ["int", "float", "str", "bool"],
      answer: "str",
      explanation: "'10' is in quotes, so it's a string."
    },
    {
      question: "Which keyword is used to define a constant in Python?",
      options: ["const", "let", "var", "None of the above"],
      answer: "None of the above",
      explanation: "Python doesn't have a keyword for constants."
    },
    {
      question: "What is the output of: type(3.5)?",
      options: ["int", "str", "float", "double"],
      answer: "float",
      explanation: "3.5 is a floating point number."
    },
    {
      question: "Which of the following is a mutable data type?",
      options: ["tuple", "int", "list", "str"],
      answer: "list",
      explanation: "Only lists are mutable among the options."
    },
    {
      question: "Which data type is used to store True or False?",
      options: ["int", "bool", "float", "str"],
      answer: "bool",
      explanation: "The bool type is used for Boolean values."
    },
    {
      question: "What is the default data type of input() function?",
      options: ["int", "str", "float", "bool"],
      answer: "str",
      explanation: "input() always returns a string by default."
    },
    {
      question: "Which operator is used for assignment in Python?",
      options: ["==", "=", ":=", "==="],
      answer: "=",
      explanation: "'=' assigns values. '==' checks equality."
    },
    {
      question: "Which method converts a string to an integer?",
      options: ["int()", "str()", "float()", "bool()"],
      answer: "int()",
      explanation: "int('10') converts string '10' to integer 10."
    },
    {
      question: "What is the type of: type(True)?",
      options: ["str", "type", "bool", "<class 'bool'>"],
      answer: "type",
      explanation: "type(True) returns <class 'bool'>, which is a 'type' object."
    }
  ]
};

const urlParams = new URLSearchParams(window.location.search);
const topic = urlParams.get("topic") || "variables";
const questions = quizData[topic];

let currentIndex = 0;
let score = 0;

function loadQuestion() {
  const q = questions[currentIndex];
  document.getElementById("question").innerText = q.question;
  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.className = "option-btn";
    btn.onclick = () => checkAnswer(opt, q.answer, q.explanation);
    optionsContainer.appendChild(btn);
  });

  document.getElementById("feedback").innerText = "";
}

function checkAnswer(selected, correct, explanation) {
  const feedback = document.getElementById("feedback");
  if (selected === correct) {
    feedback.innerText = "✅ Correct!";
    score++;
  } else {
    feedback.innerText = `❌ Incorrect! ${explanation}`;
  }

  // disable buttons
  Array.from(document.getElementsByClassName("option-btn")).forEach(btn => {
    btn.disabled = true;
    if (btn.innerText === correct) btn.style.backgroundColor = "#90ee90";
    if (btn.innerText === selected && selected !== correct) btn.style.backgroundColor = "#f08080";
  });
}

function nextQuestion() {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    localStorage.setItem("total", questions.length);
    window.location.href = "result.html";
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion();
  }
}

if (document.getElementById("question")) {
  loadQuestion();
}
