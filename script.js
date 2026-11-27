const $ = (id) => document.getElementById(id);
const screens = ["welcomeScreen", "selectionScreen", "quizScreen", "resultScreen"];
let currentQuestion = 0, score = 0, selectedIndex = null, answered = false;
let activeQuestions = [];
function showScreen(id) { screens.forEach(screen => $(screen).classList.toggle("active", screen === id)); }
function showSelection() { buildQuizGrid(); showScreen("selectionScreen"); }
function buildQuizGrid() {
  const grid = $("quizNumberGrid"); grid.innerHTML = "";
  for (let n = 1; n <= 50; n++) {
    const button = document.createElement("button");
    button.className = "quiz-number" + (n <= quizQuestions.length ? " available" : " locked");
    button.type = "button"; button.textContent = n;
    button.setAttribute("aria-label", n <= quizQuestions.length ? `Quiz ${n}` : `Quiz ${n}, not added yet`);
    if (n <= quizQuestions.length) button.addEventListener("click", () => startQuiz(n - 1));
    else { button.disabled = true; button.title = "Quiz မထည့်ရသေးပါ / Coming soon"; }
    grid.appendChild(button);
  }
}
function startQuiz(index) {
  activeQuestions = [quizQuestions[index]]; currentQuestion = 0; score = 0;
  $("score").textContent = score; showScreen("quizScreen"); renderQuestion();
}
function renderQuestion() {
  const q = activeQuestions[currentQuestion]; selectedIndex = null; answered = false;
  const total = activeQuestions.length, number = String(currentQuestion + 1).padStart(2, "0");
  $("questionCount").textContent = `QUESTION ${number} / ${String(total).padStart(2,"0")}`;
  $("questionNumber").textContent = `QUESTION ${number}`;
  $("progressPercent").textContent = `${Math.round(((currentQuestion + 1) / total) * 100)}%`;
  $("progressFill").style.width = `${((currentQuestion + 1) / total) * 100}%`;
  const image = $("questionImage");
  if (q.image) { image.src = q.image; image.hidden = false; } else { image.removeAttribute("src"); image.hidden = true; }
  $("questionJapanese").textContent = q.japanese;
  $("questionBurmese").textContent = q.burmese || "";
  $("feedback").textContent = ""; $("nextBtn").disabled = true;
  $("nextBtn").innerHTML = 'FINISH <span>✦</span>';
  const grid = $("optionsGrid"); grid.innerHTML = "";
  q.options.forEach((option, index) => {
    const button = document.createElement("button"); button.className = "option-btn"; button.type = "button";
    const letter = document.createElement("span"); letter.className = "option-letter"; letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span"); label.textContent = option;
    button.append(letter, label); button.addEventListener("click", () => chooseAnswer(index)); grid.appendChild(button);
  });
}
function chooseAnswer(index) {
  if (answered) return;
  selectedIndex = index;
  document.querySelectorAll(".option-btn").forEach((button, i) => button.classList.toggle("selected", i === index));
  $("feedback").textContent = "ရွေးချယ်မှုကို အတည်ပြုရန် SHOW ANSWER ကိုနှိပ်ပါ။"; $("nextBtn").disabled = false;
}
function revealAnswer() {
  if (answered) return;
  if (selectedIndex === null) { $("feedback").textContent = "အဖြေတစ်ခုကို အရင်ရွေးချယ်ပေးပါ။ / まず答えを選んでください。"; return; }
  answered = true; const q = activeQuestions[currentQuestion];
  document.querySelectorAll(".option-btn").forEach((button, i) => { button.disabled = true; if (i === q.correctIndex) button.classList.add("correct"); else if (i === selectedIndex) button.classList.add("wrong"); });
  if (selectedIndex === q.correctIndex) { score++; $("score").textContent = score; $("feedback").textContent = "正解！ မှန်ကန်ပါတယ်！ ✦ " + (q.explanation || ""); }
  else $("feedback").textContent = "残念！ အဖြေမှန်က " + q.options[q.correctIndex] + " ဖြစ်ပါတယ်။ " + (q.explanation || "");
  $("nextBtn").disabled = false;
}
function nextQuestion() { if (!answered) { if (selectedIndex === null) return; revealAnswer(); return; } showResults(); }
function showResults() {
  $("finalScore").textContent = score; $("totalScore").textContent = `/ ${activeQuestions.length}`;
  $("resultMessage").textContent = score === 1 ? "すばらしい！ အရမ်းတော်ပါတယ်။ Thank you for playing!" : "参加してくれてありがとう！ ပါဝင်ပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။";
  showScreen("resultScreen");
}
function toggleFullscreen() { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
$("startBtn").addEventListener("click", showSelection);
$("selectionBackBtn").addEventListener("click", () => showScreen("welcomeScreen"));
$("revealBtn").addEventListener("click", revealAnswer); $("nextBtn").addEventListener("click", nextQuestion);
$("restartBtn").addEventListener("click", () => showSelection()); $("returnGridBtn").addEventListener("click", showSelection);
$("fullscreenBtn").addEventListener("click", toggleFullscreen);
document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === "f") toggleFullscreen();
  if ($("welcomeScreen").classList.contains("active") && event.key === "Enter") showSelection();
  if (!$ ("quizScreen").classList.contains("active")) return;
  if (["1","2","3","4"].includes(event.key)) chooseAnswer(Number(event.key) - 1);
  if (event.key === "Enter" && !$("nextBtn").disabled) nextQuestion();
});
