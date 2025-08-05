const grid = document.getElementById("game-grid");
const startBtn = document.getElementById("start-btn");
const endBtn = document.getElementById("end-btn");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const gun = document.getElementById("gun");
const laserDot = document.getElementById("laser-dot");
const gunSound = document.getElementById("gun-sound");

let moleTimer = null;
let countdownTimer = null;
let timeLeft = 30;
let score = 0;

// Create holes and moles
for (let i = 0; i < 9; i++) {
  const hole = document.createElement("div");
  hole.classList.add("hole");

  const mole = document.createElement("div");
  mole.classList.add("mole");

  mole.addEventListener("click", () => {
    if (!mole.classList.contains("blood")) {
      score++;
      scoreDisplay.textContent = `Score: ${score}`;
    }
    mole.classList.add("blood");
    gunSound.currentTime = 0;
    gunSound.play();
    setTimeout(() => {
      mole.classList.remove("blood");
      mole.style.display = "none";
    }, 500);
  });

  hole.appendChild(mole);
  grid.appendChild(hole);
}

function showMole() {
  const moles = document.querySelectorAll(".mole");
  moles.forEach(m => {
    m.style.display = "none";
    m.classList.remove("blood");
  });
  const index = Math.floor(Math.random() * moles.length);
  moles[index].style.display = "block";
}

function startGame() {
  score = 0;
  timeLeft = 60;
  scoreDisplay.textContent = "Score: 0";
  timerDisplay.textContent = "Time: 60";

  showMole();
  moleTimer = setInterval(showMole, 800);
  countdownTimer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time: ${timeLeft}`;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(moleTimer);
  clearInterval(countdownTimer);
  document.querySelectorAll(".mole").forEach(m => m.style.display = "none");
  timerDisplay.textContent = "Time: 0";
}

startBtn.addEventListener("click", startGame);
endBtn.addEventListener("click", endGame);

// Laser dot and gun follow mouse
document.addEventListener("mousemove", (e) => {
  laserDot.style.left = e.pageX + "px";
  laserDot.style.top = e.pageY + "px";
  gun.style.left = e.pageX + "px";
});
