let playerScore = 0;
let aiScore = 0;
let drawScore = 0;

const playerScoreEl = document.getElementById("playerScore");
const aiScoreEl = document.getElementById("aiScore");
const drawScoreEl = document.getElementById("drawScore");


const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let player = "X";
let ai = "O";
let gameOver = false;

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", playerMove);
});

function playerMove(e) {
  const index = e.target.dataset.index;

  if (board[index] !== "" || gameOver) return;

  board[index] = player;
  e.target.textContent = player;

 if (checkWinner(player)) {
  playerScore++;
  playerScoreEl.textContent = playerScore;

  statusText.textContent = "🎉 You Win!";
  gameOver = true;
  return;
}
 if (board.every(cell => cell !== "")) {
  drawScore++;
  drawScoreEl.textContent = drawScore;

  statusText.textContent = "🤝 Draw!";
  gameOver = true;
  return;
}

  statusText.textContent = "🤖 AI Thinking...";

  setTimeout(aiMove, 500);
}

function aiMove() {
  let bestScore = -Infinity;
  let move;

  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      board[i] = ai;

      let score = minimax(board, 0, false);

      board[i] = "";

      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }

  board[move] = ai;
  cells[move].textContent = ai;

  if (checkWinner(ai)) {
    aiScore++;
    aiScoreEl.textContent = aiScore;

    statusText.textContent = "🤖 AI Wins!";
    gameOver = true;
    return;
  }

  if (board.every(cell => cell !== "")) {
    drawScore++;
    drawScoreEl.textContent = drawScore;

    statusText.textContent = "🤝 Draw!";
    gameOver = true;
    return;
  }

  statusText.textContent = "Your Turn (X)";
}
function minimax(boardState, depth, isMaximizing) {
  if (checkWinnerFor(boardState, ai)) return 10 - depth;
  if (checkWinnerFor(boardState, player)) return depth - 10;

  if (boardState.every(cell => cell !== "")) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;

    for (let i = 0; i < boardState.length; i++) {
      if (boardState[i] === "") {
        boardState[i] = ai;

        let score = minimax(boardState, depth + 1, false);

        boardState[i] = "";

        bestScore = Math.max(score, bestScore);
      }
    }

    return bestScore;
  } else {
    let bestScore = Infinity;

    for (let i = 0; i < boardState.length; i++) {
      if (boardState[i] === "") {
        boardState[i] = player;

        let score = minimax(boardState, depth + 1, true);

        boardState[i] = "";

        bestScore = Math.min(score, bestScore);
      }
    }

    return bestScore;
  }
}

function checkWinner(symbol) {
  return winPatterns.some(pattern => {
    return pattern.every(index => board[index] === symbol);
  });
}
function checkWinnerFor(boardState, symbol) {
  return winPatterns.some(pattern => {
    return pattern.every(index => boardState[index] === symbol);
  });
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameOver = false;

  cells.forEach(cell => {
    cell.textContent = "";
  });

  statusText.textContent = "Your Turn (X)";
} 





const binaryBg = document.querySelector(".binary-bg");

for (let i = 0; i < 80; i++) {
  const span = document.createElement("span");

  span.classList.add("binary");
  span.textContent = Math.random() > 0.5 ? "1" : "0";

  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration =
    Math.random() * 8 + 5 + "s";

  span.style.fontSize =
    Math.random() * 20 + 15 + "px";

  binaryBg.appendChild(span);
}