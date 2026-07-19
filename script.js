// Initial flashcards
let flashcards = [
  { question: "What is 2+2?", answer: "4" },
  { question: "Capital of France?", answer: "Paris" }
];

let currentIndex = 0;

// DOM elements
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const showBtn = document.getElementById("show-answer");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const addBtn = document.getElementById("add");
const editBtn = document.getElementById("edit");
const deleteBtn = document.getElementById("delete");

// Render current card
function renderCard() {
  if (flashcards.length === 0) {
    questionEl.textContent = "No flashcards available";
    answerEl.textContent = "";
    return;
  }
  questionEl.textContent = flashcards[currentIndex].question;
  answerEl.textContent = flashcards[currentIndex].answer;
  answerEl.classList.add("hidden");
}

// Show/hide answer
showBtn.addEventListener("click", () => {
  answerEl.classList.toggle("hidden");
});

// Navigation
nextBtn.addEventListener("click", () => {
  if (flashcards.length > 0) {
    currentIndex = (currentIndex + 1) % flashcards.length;
    renderCard();
  }
});

prevBtn.addEventListener("click", () => {
  if (flashcards.length > 0) {
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    renderCard();
  }
});

// Add new card
addBtn.addEventListener("click", () => {
  const q = document.getElementById("new-question").value;
  const a = document.getElementById("new-answer").value;
  if (q && a) {
    flashcards.push({ question: q, answer: a });
    currentIndex = flashcards.length - 1;
    renderCard();
    saveToStorage();
  }
});

// Edit current card
editBtn.addEventListener("click", () => {
  const q = document.getElementById("new-question").value;
  const a = document.getElementById("new-answer").value;
  if (q && a && flashcards.length > 0) {
    flashcards[currentIndex] = { question: q, answer: a };
    renderCard();
    saveToStorage();
  }
});

// Delete current card
deleteBtn.addEventListener("click", () => {
  if (flashcards.length > 0) {
    flashcards.splice(currentIndex, 1);
    currentIndex = Math.max(0, currentIndex - 1);
    renderCard();
    saveToStorage();
  }
});

// Save to localStorage
function saveToStorage() {
  localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

// Load from localStorage
function loadFromStorage() {
  const data = localStorage.getItem("flashcards");
  if (data) {
    flashcards = JSON.parse(data);
  }
}

loadFromStorage();
renderCard();
