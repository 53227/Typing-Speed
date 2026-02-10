const levels = [
  {
    time: 60,
    texts: [
      "Typing is a useful skill.",
      "Practice typing daily.",
      "Speed improves with time."
    ]
  },
  {
    time: 50,
    texts: [
      "Typing fast requires focus and accuracy.",
      "Consistency matters more than speed."
    ]
  },
  {
    time: 45,
    texts: [
      "Good typing skills increase productivity and confidence.",
      "Programming becomes easier with better typing speed."
    ]
  },
  {
    time: 40,
    texts: [
      "Typing accuracy is more important than typing fast without control.",
      "Professional coders rely heavily on strong typing skills."
    ]
  },
  {
    time: 30,
    texts: [
      "Mastering typing requires patience discipline and consistent practice every day."
    ]
  }
];

let currentLevel = 0;
let timer;
let interval;
let started = false;

const textDisplay = document.getElementById("textDisplay");
const inputField = document.getElementById("inputField");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const cpmEl = document.getElementById("cpm");
const accuracyEl = document.getElementById("accuracy");
const levelEl = document.getElementById("level");

function loadLevel() {
  const level = levels[currentLevel];
  timer = level.time;
  timeEl.innerText = timer;
  levelEl.innerText = currentLevel + 1;
  inputField.value = "";
  inputField.disabled = false;
  started = false;
  clearInterval(interval);

  textDisplay.innerHTML = "";
  const text = level.texts[Math.floor(Math.random() * level.texts.length)];
  text.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    textDisplay.appendChild(span);
  });
}

function startTimer() {
  interval = setInterval(() => {
    timer--;
    timeEl.innerText = timer;
    if (timer === 0) {
      clearInterval(interval);
      finishLevel();
    }
  }, 1000);
}

inputField.addEventListener("input", () => {
  if (!started) {
    startTimer();
    started = true;
  }

  const chars = textDisplay.querySelectorAll("span");
  const inputChars = inputField.value.split("");
  let correct = 0;

  chars.forEach((char, index) => {
    if (inputChars[index] == null) {
      char.classList.remove("correct", "incorrect");
    } else if (inputChars[index] === char.innerText) {
      char.classList.add("correct");
      char.classList.remove("incorrect");
      correct++;
    } else {
      char.classList.add("incorrect");
      char.classList.remove("correct");
    }
  });

  const typed = inputChars.length;
  const minutes = (levels[currentLevel].time - timer) / 60;

  wpmEl.innerText = Math.round((correct / 5) / minutes) || 0;
  cpmEl.innerText = Math.round(correct / minutes) || 0;
  accuracyEl.innerText = typed ? Math.round((correct / typed) * 100) + "%" : "100%";
});

function finishLevel() {
  inputField.disabled = true;
  const accuracy = parseInt(accuracyEl.innerText);

  setTimeout(() => {
    if (accuracy >= 85) {
      if (currentLevel < levels.length - 1) {
        alert("🔥 Level Cleared! Moving to next level.");
        currentLevel++;
        resetStats();
        loadLevel();
      } else {
        alert("🏆 Congratulations! You completed all levels!");
      }
    } else {
      alert("❌ Accuracy too low! Try again.");
      resetStats();
      loadLevel();
    }
  }, 500);
}

function resetStats() {
  wpmEl.innerText = 0;
  cpmEl.innerText = 0;
  accuracyEl.innerText = "100%";
}

function restartTest() {
  resetStats();
  loadLevel();
}

loadLevel();
