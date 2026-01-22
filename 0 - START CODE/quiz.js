 // DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");
const dom_progress_bar = document.querySelector("#progress-bar");

// NEW DOM ELEMENTS FOR EDITION -------------------------------------------
const dom_edition_view = document.querySelector("#edition-view");
const dom_questions_list = document.querySelector("#questions-list");
const dom_dialog = document.querySelector("#question-dialog");
const dom_save_btn = document.querySelector("#save-question-btn");
let editIndex = null;

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

function hide(element) { element.style.display = "none"; }
function show(element) { element.style.display = "block"; }

function onStart() {
  hide(dom_start);
  hide(dom_score);
  hide(dom_edition_view);
  show(dom_quiz);
  runningQuestionIndex = 0;
  score = 0;
  renderQuestion();
}

function renderQuestion() {
  const currentQuestion = questions[runningQuestionIndex];
  dom_question.textContent = currentQuestion.title;
  dom_choiceA.textContent = currentQuestion.choiceA;
  dom_choiceB.textContent = currentQuestion.choiceB;
  dom_choiceC.textContent = currentQuestion.choiceC;
  dom_choiceD.textContent = currentQuestion.choiceD;
  
  // BONUS: Update Progress Bar
  const progressPercent = (runningQuestionIndex / questions.length) * 100;
  dom_progress_bar.style.width = progressPercent + "%";
}

function renderScore() {
  const scorePercent = Math.round((score / questions.length) * 100);
  dom_score.innerHTML = `<h2>Your score: ${scorePercent}%</h2>`;
  let emoji = "😡";
  if (scorePercent >= 80) emoji = "😁";
  else if (scorePercent >= 60) emoji = "🙂";
  else if (scorePercent >= 40) emoji = "😐";
  else if (scorePercent >= 20) emoji = "😠";
  dom_score.innerHTML += `<div style="font-size: 60px">${emoji}</div>`;
}

function onPlayerSubmit(answer) {
  const currentQuestion = questions[runningQuestionIndex];
  if (answer === currentQuestion.correct) { score++; }
  runningQuestionIndex++;
  if (runningQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    // Final progress update
    dom_progress_bar.style.width = "100%";
    hide(dom_quiz);
    show(dom_score);
    renderScore();
  }
}

// EDITION LOGIC ---------------------------------------------------------

function showEdition() {
    hide(dom_quiz); hide(dom_start); hide(dom_score);
    show(dom_edition_view);
    renderEditionView();
}

function showQuizHome() {
    hide(dom_edition_view);
    show(dom_start);
}


function renderEditionView() {
  dom_questions_list.innerHTML = "";
  questions.forEach((q, index) => {
    const item = document.createElement("div");
    item.className = "question-item";
    item.innerHTML = `
      <span>${q.title}</span>
      <div class="action-btns">
        <button onclick="openEditDialog(${index})">📝</button>
        <button onclick="deleteQuestion(${index})">🗑</button>
      </div>
    `;
    dom_questions_list.appendChild(item);
  });
}

// BONUS: Select correct answer by clicking input
function setCorrect(choice) {
  document.querySelector("#edit-correct").value = choice;
  document.querySelectorAll(".bonus-inputs input").forEach(input => {
    input.classList.remove("is-correct");
  });
  document.querySelector(`#edit-${choice}`).classList.add("is-correct");
}

function openEditDialog(index = null) {
  editIndex = index;
  // Reset highlights
  document.querySelectorAll(".bonus-inputs input").forEach(i => i.classList.remove("is-correct"));
  
  if (index !== null) {
    const q = questions[index];
    document.querySelector("#edit-title").value = q.title;
    document.querySelector("#edit-A").value = q.choiceA;
    document.querySelector("#edit-B").value = q.choiceB;
    document.querySelector("#edit-C").value = q.choiceC;
    document.querySelector("#edit-D").value = q.choiceD;
    setCorrect(q.correct);
    document.querySelector("#dialog-title").textContent = "Edit question";
    dom_save_btn.textContent = "Update";
  } else {
    document.querySelectorAll(".modal-body input").forEach(i => i.value = "");
    document.querySelector("#dialog-title").textContent = "Create new question";
    dom_save_btn.textContent = "Create";
  }
  show(dom_dialog);
}

function saveQuestion() {
  const newQ = {
    title: document.querySelector("#edit-title").value,
    choiceA: document.querySelector("#edit-A").value,
    choiceB: document.querySelector("#edit-B").value,
    choiceC: document.querySelector("#edit-C").value,
    choiceD: document.querySelector("#edit-D").value,
    correct: document.querySelector("#edit-correct").value,
  };
  if (editIndex !== null) { questions[editIndex] = newQ; } 
  else { questions.push(newQ); }
  hide(dom_dialog);
  renderEditionView();
}

function deleteQuestion(index) {
  questions.splice(index, 1);
  renderEditionView();
}

// INITIAL STATE & LISTENERS
dom_start.addEventListener("click", onStart);
dom_save_btn.addEventListener("click", saveQuestion);

show(dom_start);
hide(dom_quiz);
hide(dom_score);
