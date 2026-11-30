const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");
const speedElement = document.getElementById("speed");
const bestElement = document.getElementById("best");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlayText = document.getElementById("overlay-text");
const startButton = document.getElementById("start-button");

const player = new Player(canvas);
const world = new World(canvas);
const obstacles = new Obstacles(canvas);

let score = 0;
let running = false;
let lastTime = 0;
let baseSpeed = 230;
let gameSpeed = baseSpeed;
let best = Number(localStorage.getItem("snakeRunnerBest") || 0);
let keys = { left: false, right: false };

bestElement.textContent = best;

function updateHud() {
  scoreElement.textContent = Math.floor(score);
  speedElement.textContent = (gameSpeed / baseSpeed).toFixed(1) + "x";
  bestElement.textContent = best;
}

function startGame() {
  score = 0;
  gameSpeed = baseSpeed;
  player.x = canvas.width / 2 - player.width / 2;
  player.direction = 0;
  obstacles.reset();
  keys.left = keys.right = false;
  running = true;
  overlay.classList.add("hidden");
  lastTime = performance.now();
  updateHud();
}

function endGame() {
  running = false;
  const finalScore = Math.floor(score);
  if (finalScore > best) {
    best = finalScore;
    localStorage.setItem("snakeRunnerBest", String(best));
  }
  overlayTitle.textContent = "Peli päättyi!";
  overlayText.textContent = `Sait ${finalScore} pistettä. Kerää omenoita ja väistä kiviä – kokeile uudestaan!`;
  startButton.textContent = "PELAA UUDELLEEN";
  overlay.classList.remove("hidden");
  updateHud();
}

function setDirection() {
  player.direction = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
}

function setKey(key, pressed) {
  if (key === "ArrowLeft" || key.toLowerCase() === "a") keys.left = pressed;
  if (key === "ArrowRight" || key.toLowerCase() === "d") keys.right = pressed;
  setDirection();
}

window.addEventListener("keydown", e => {
  if (["ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  setKey(e.key, true);
  if (!running && e.key === " ") startGame();
});
window.addEventListener("keyup", e => setKey(e.key, false));
window.addEventListener("blur", () => { keys.left = keys.right = false; setDirection(); });

function holdButton(buttonId, direction) {
  const button = document.getElementById(buttonId);
  const down = e => { e.preventDefault(); keys[direction] = true; setDirection(); };
  const up = e => { e.preventDefault(); keys[direction] = false; setDirection(); };
  button.addEventListener("pointerdown", down);
  button.addEventListener("pointerup", up);
  button.addEventListener("pointerleave", up);
  button.addEventListener("pointercancel", up);
}
holdButton("left-button", "left");
holdButton("right-button", "right");
startButton.addEventListener("click", startGame);

function draw() {
  world.draw(ctx);
  obstacles.draw(ctx);
  player.draw(ctx);
}

function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.035);
  lastTime = now;

  if (running) {
    // Nopeus kasvaa pisterajoilla.
    const level = Math.floor(score / 50);
    gameSpeed = baseSpeed + level * 24;
    score += dt * (5 + level * 0.8);
    player.update(dt);
    world.update(dt, gameSpeed);
    obstacles.update(dt, gameSpeed);

    const collision = obstacles.checkCollisions(player);
    score += collision.points;
    if (collision.dead) endGame();
    updateHud();
  }

  draw();
  requestAnimationFrame(loop);
}

draw();
requestAnimationFrame(loop);
