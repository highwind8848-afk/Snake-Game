const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const startButton = document.getElementById("startButton");
const overlay = document.getElementById("overlay");
const overlayText = document.getElementById("overlayText");

const gridSize = 20;
const tileCount = canvas.width / gridSize;
const initialSpeedMs = 120;

let snake;
let direction;
let nextDirection;
let food;
let score;
let gameTimer;
let gameRunning = false;

function randomCell() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount),
  };
}

function isOnSnake(cell) {
  return snake.some((segment) => segment.x === cell.x && segment.y === cell.y);
}

function placeFood() {
  let candidate = randomCell();
  while (isOnSnake(candidate)) {
    candidate = randomCell();
  }
  food = candidate;
}

function resetGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { ...direction };
  score = 0;
  scoreEl.textContent = score;
  placeFood();
  draw();
}

function startGame() {
  if (gameTimer) {
    clearInterval(gameTimer);
  }
  resetGame();
  gameRunning = true;
  overlay.classList.add("hidden");
  startButton.textContent = "Restart";
  gameTimer = setInterval(gameLoop, initialSpeedMs);
}

function endGame() {
  gameRunning = false;
  clearInterval(gameTimer);
  overlay.classList.remove("hidden");
  overlayText.textContent = `Game Over! Final score: ${score}`;
  overlayText.classList.add("game-over");
}

function gameLoop() {
  direction = { ...nextDirection };
  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  const hitsWall =
    head.x < 0 || head.y < 0 || head.x >= tileCount || head.y >= tileCount;
  const hitsSelf = snake.some(
    (segment) => segment.x === head.x && segment.y === head.y
  );

  if (hitsWall || hitsSelf) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 1;
    scoreEl.textContent = score;
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function drawCell(cell, color) {
  const x = cell.x * gridSize;
  const y = cell.y * gridSize;

  ctx.fillStyle = color;
  ctx.fillRect(x + 1, y + 1, gridSize - 2, gridSize - 2);
}

function drawGrid() {
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#edf2f7";
  ctx.lineWidth = 1;
  for (let i = 0; i <= tileCount; i += 1) {
    const p = i * gridSize;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, canvas.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(canvas.width, p);
    ctx.stroke();
  }
}

function draw() {
  drawGrid();

  drawCell(food, "#f97316");

  snake.forEach((segment, index) => {
    const color = index === 0 ? "#0f766e" : "#14b8a6";
    drawCell(segment, color);
  });
}

function setDirection(key) {
  const map = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    w: { x: 0, y: -1 },
    s: { x: 0, y: 1 },
    a: { x: -1, y: 0 },
    d: { x: 1, y: 0 },
  };

  const newDirection = map[key];
  if (!newDirection || !gameRunning) {
    return;
  }

  const oppositeDirection =
    newDirection.x === -direction.x && newDirection.y === -direction.y;
  if (!oppositeDirection) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(key)) {
    event.preventDefault();
  }
  setDirection(key);
});

startButton.addEventListener("click", () => {
  overlayText.classList.remove("game-over");
  overlayText.textContent = "";
  startGame();
});

resetGame();
