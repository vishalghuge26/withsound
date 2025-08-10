const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

let player = { x: 200, y: 700, w: 40, h: 60, lane: 2 };
let enemies = [];
let score = 0;
let highscore = 0;
let gameOver = false;

const lanes = [100, 200, 300];
const enemySpeed = 4;
const playerSpeed = 100; // lane switch

document.addEventListener('click', () => {
  if (gameOver) return;
  // Alternate left/right
  player.lane = player.lane === lanes.length - 1 ? 0 : player.lane + 1;
  player.x = lanes[player.lane] - player.w / 2;
});

document.getElementById('restart-btn').addEventListener('click', startGame);

function spawnEnemy() {
  const lane = Math.floor(Math.random() * lanes.length);
  enemies.push({
    x: lanes[lane] - 20,
    y: -60,
    w: 40,
    h: 60
  });
}

function update() {
  if (gameOver) return;

  // Move enemies
  for (let e of enemies) {
    e.y += enemySpeed;
  }

  // Remove offscreen enemies
  enemies = enemies.filter(e => e.y < canvas.height);

  // Collision detection
  for (let e of enemies) {
    if (
      player.x < e.x + e.w &&
      player.x + player.w > e.x &&
      player.y < e.y + e.h &&
      player.y + player.h > e.y
    ) {
      endGame();
    }
  }

  score++;
  if (score > highscore) highscore = score;

  if (Math.random() < 0.02) spawnEnemy();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw player (triangle ship)
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.moveTo(player.x + player.w / 2, player.y);
  ctx.lineTo(player.x, player.y + player.h);
  ctx.lineTo(player.x + player.w, player.y + player.h);
  ctx.closePath();
  ctx.fill();

  // Draw enemies (red rectangles)
  ctx.fillStyle = 'red';
  for (let e of enemies) {
    ctx.fillRect(e.x, e.y, e.w, e.h);
  }

  // Update HUD
  document.getElementById('score-val').textContent = score;
  document.getElementById('high-val').textContent = highscore;
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function startGame() {
  player = { x: lanes[1] - 20, y: 700, w: 40, h: 60, lane: 1 };
  enemies = [];
  score = 0;
  gameOver = false;
  document.getElementById('overlay').classList.add('hidden');
}

function endGame() {
  gameOver = true;
  document.getElementById('overlay').classList.remove('hidden');
  document.getElementById('final-score').textContent = score;
}

startGame();
loop();
