const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 300;
canvas.height = 300;

const box = 15;
let snake = [{ x: 9 * box, y: 10 * box }];
let food = randomFood();
let direction;
let score = 0;
let game;
let gameRunning = false;

document.addEventListener("keydown", keyControl);

function keyControl(e) {
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box,
  };
}

function collision(newHead, snake) {
  return snake.some(seg => seg.x === newHead.x && seg.y === newHead.y);
}

function drawGame() {
  ctx.fillStyle = "#001100";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw food
  ctx.fillStyle = "#ff0033";
  ctx.fillRect(food.x, food.y, box, box);

  // Draw snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "#00ff66" : "#00cc55";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // Movement
  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "LEFT") headX -= box;
  if (direction === "UP") headY -= box;
  if (direction === "RIGHT") headX += box;
  if (direction === "DOWN") headY += box;

  // Eat food
  if (headX === food.x && headY === food.y) {
    score++;
    document.getElementById("score").innerText = score;
    food = randomFood();
  } else {
    snake.pop();
  }

  const newHead = { x: headX, y: headY };

  // Game Over
  if (
    headX < 0 ||
    headY < 0 ||
    headX >= canvas.width ||
    headY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    alert("Game Over 😢\nYour Score: " + score);
    gameRunning = false;
    return;
  }

  snake.unshift(newHead);
}

function startGame() {
  if (!gameRunning) {
    snake = [{ x: 9 * box, y: 10 * box }];
    direction = null;
    food = randomFood();
    score = 0;
    document.getElementById("score").innerText = score;
    clearInterval(game);
    game = setInterval(drawGame, 100);
    gameRunning = true;
  }
}

// Button Controls
document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("upBtn").addEventListener("click", () => (direction = "UP"));
document.getElementById("downBtn").addEventListener("click", () => (direction = "DOWN"));
document.getElementById("leftBtn").addEventListener("click", () => (direction = "LEFT"));
document.getElementById("rightBtn").addEventListener("click", () => (direction = "RIGHT"));
