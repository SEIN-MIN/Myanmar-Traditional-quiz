const $ = (id) => document.getElementById(id);
const screens = ["welcomeScreen", "selectionScreen", "quizScreen", "resultScreen"];
let currentQuestion = 0, score = 0, selectedIndex = null, answered = false;
let activeQuestions = [];
const playedQuizNumbers = new Set();
function showScreen(id) { screens.forEach(screen => $(screen).classList.toggle("active", screen === id)); }
function showSelection() { buildQuizGrid(); showScreen("selectionScreen"); }
function buildQuizGrid() {
  const grid = $("quizNumberGrid"); grid.innerHTML = "";
  for (let n = 1; n <= 10; n++) {
    const button = document.createElement("button");
    button.className = "quiz-number available" + (playedQuizNumbers.has(n) ? " played" : "");
    button.type = "button"; button.textContent = n;
    button.setAttribute("aria-label", playedQuizNumbers.has(n) ? `Quiz ${n}, already played` : `Quiz ${n}`);
    button.addEventListener("click", () => startQuiz(n - 1));
    grid.appendChild(button);
  }
}
function startQuiz(index) {
  activeQuestions = [quizQuestions[index]]; currentQuestion = 0; score = 0;
  playedQuizNumbers.add(index + 1);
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
  $("nextBtn").innerHTML = 'NEXT <span>➜</span>';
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
function nextQuestion() { if (!answered) { if (selectedIndex === null) return; revealAnswer(); return; } showSelection(); }
function showResults() {
  $("finalScore").textContent = score; $("totalScore").textContent = `/ ${activeQuestions.length}`;
  $("resultMessage").textContent = score === 1 ? "すばらしい！ အရမ်းတော်ပါတယ်။ Thank you for playing!" : "参加してくれてありがとう！ ပါဝင်ပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။";
  showScreen("resultScreen");
}

function syncFullscreenButton() {
  const active = !!(document.fullscreenElement || document.webkitFullscreenElement ||
    document.body.classList.contains("app-fullscreen"));
  const button = $("fullscreenBtn");
  if (!button) return;
  button.textContent = active ? "⤢" : "⛶";
  button.title = active ? "Exit fullscreen" : "Fullscreen";
  button.setAttribute("aria-label", active ? "Exit fullscreen" : "Enter fullscreen");
}

function toggleFullscreen() {
  const root = document.documentElement;
  const body = document.body;
  const isNativeFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement);
  const isFallbackFullscreen = body.classList.contains("app-fullscreen");

  if (isNativeFullscreen) {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) {
      try {
        const result = exit.call(document);
        if (result && typeof result.catch === "function") result.catch(() => {});
      } catch (error) {}
    }
    body.classList.remove("app-fullscreen");
    syncFullscreenButton();
    return;
  }

  if (isFallbackFullscreen) {
    body.classList.remove("app-fullscreen");
    syncFullscreenButton();
    return;
  }

  // Request native fullscreen immediately inside the click event. Do not await
  // anything before this call: browsers require a direct user gesture.
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  if (request) {
    try {
      const result = request.call(root);
      if (result && typeof result.catch === "function") {
        result.catch(() => {
          // Some embedded previews block native fullscreen. Keep the page usable
          // and switch to a full-viewport presentation layout instead.
          body.classList.add("app-fullscreen");
          syncFullscreenButton();
        });
      }
    } catch (error) {
      body.classList.add("app-fullscreen");
    }
  } else {
    body.classList.add("app-fullscreen");
  }
  syncFullscreenButton();
}

document.addEventListener("fullscreenchange", syncFullscreenButton);
document.addEventListener("webkitfullscreenchange", syncFullscreenButton);

const bindClick = (id, handler) => {
  const element = $(id);
  if (element) element.addEventListener("click", handler);
};
bindClick("startBtn", showSelection);
bindClick("selectionBackBtn", () => showScreen("welcomeScreen"));
bindClick("revealBtn", revealAnswer);
bindClick("nextBtn", nextQuestion);
bindClick("restartBtn", showSelection); // Optional legacy button; safe if absent.
bindClick("returnGridBtn", showSelection);
bindClick("fullscreenBtn", toggleFullscreen);

document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === "f" && !event.repeat) toggleFullscreen();
  if ($("welcomeScreen")?.classList.contains("active") && event.key === "Enter") showSelection();
  if (!$("quizScreen")?.classList.contains("active")) return;
  if (["1", "2", "3", "4"].includes(event.key)) chooseAnswer(Number(event.key) - 1);
  if (event.key === "Enter" && !$("nextBtn")?.disabled) nextQuestion();
});

window.addEventListener("resize", syncFullscreenButton);
syncFullscreenButton();
