const iconsBase = ['🍎','🍋','🍇','🍉','🍒','🥝','🍓','🍊','🍌','🥥','🍑','🍐','🍍','🥭','🍏','🍈'];
const board = document.getElementById('game-board');
const startBtn = document.getElementById('start-btn');
const message = document.getElementById('message');
const timerDisplay = document.getElementById('timer');
const menuScreen = document.getElementById('menu-screen');
const gameScreen = document.getElementById('game-screen');
const difficultyButtons = document.querySelectorAll('.difficulty');

let gridSize = 3;
let icons = [];
let sequence = [];
let playerSequence = [];
let level = 1;
let gameActive = false;
let timeLeft = 50;
let timer;

// Escolher dificuldade
difficultyButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    gridSize = Number(btn.dataset.size);
    icons = iconsBase.slice(0, gridSize * gridSize);

    // Define tempo de acordo com dificuldade
    if (gridSize === 2) timeLeft = 50; // Fácil
    else if (gridSize === 3) timeLeft = 70; // Médio
    else timeLeft = 90; // Difícil

    startGameScreen();
  });
});

function startGameScreen() {
  menuScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  createBoard();
  resetGame();
}

function createBoard() {
  board.style.gridTemplateColumns = `repeat(${gridSize}, 120px)`;
  board.innerHTML = '';
  icons.forEach((icon, index) => {
    const tile = document.createElement('div');
    tile.classList.add('tile');
    tile.textContent = icon;
    tile.dataset.index = index;
    tile.addEventListener('click', handleTileClick);
    board.appendChild(tile);
  });
}

function resetGame() {
  level = 1;
  gameActive = false;
  message.textContent = '';
  sequence = [];
  playerSequence = [];
  startBtn.textContent = 'Iniciar Jogo';
  clearInterval(timer);
  timerDisplay.textContent = `Tempo: ${timeLeft}s`;
  timerDisplay.style.color = '#ffcc00';
}

function startGame() {
  level = 1;
  gameActive = true;
  message.textContent = '';
  sequence = [];
  playerSequence = [];
  startBtn.textContent = 'Reiniciar';
  resetTimer();
  nextLevel();
}

function resetTimer() {
  clearInterval(timer);
  timerDisplay.textContent = `Tempo: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Tempo: ${timeLeft}s`;
    timerDisplay.style.color = timeLeft <= 10 ? '#ff4040' : '#ffcc00';
    if (timeLeft <= 0) endGame(false);
  }, 1000);
}

function nextLevel() {
  if (level > 10) {
    message.textContent = '🎉 Você venceu!';
    clearInterval(timer);
    gameActive = false;
    return;
  }
  playerSequence = [];
  const randomIndex = Math.floor(Math.random() * icons.length);
  sequence.push(randomIndex);
  showSequence();
}

function showSequence() {
  let i = 0;
  const tiles = document.querySelectorAll('.tile');
  const interval = setInterval(() => {
    const index = sequence[i];
    tiles[index].classList.add('active');
    setTimeout(() => tiles[index].classList.remove('active'), 400);
    i++;
    if (i >= sequence.length) clearInterval(interval);
  }, 600);
}

function handleTileClick(e) {
  if (!gameActive) return;
  const index = Number(e.target.dataset.index);
  const tile = e.target;
  tile.classList.add('active');
  setTimeout(() => tile.classList.remove('active'), 200);
  playerSequence.push(index);
  checkSequence();
}

function checkSequence() {
  const lastIndex = playerSequence.length - 1;
  if (playerSequence[lastIndex] !== sequence[lastIndex]) {
    endGame(false);
    return;
  }

  if (playerSequence.length === sequence.length) {
    level++;
    setTimeout(() => nextLevel(), 800);
  }
}

function endGame(win) {
  gameActive = false;
  clearInterval(timer);
  if (!win && timeLeft <= 0) message.textContent = '⏰ TEMPO ESGOTADO!';
  else if (!win) message.textContent = '❌ Sequência incorreta!';
}

startBtn.addEventListener('click', startGame);
