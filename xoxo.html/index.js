// Step 1: Select all the cells
const cell = document.querySelectorAll('.cell');

// Step 2: Loop through each cell
cell.forEach((cell) => {
  // Step 3: Add click listener
  cell.addEventListener('click', () => {
    console.log('A cell was clicked!');
  });
});
let username;
document.getElementById("mySubmit").onclick = function() {
    username = document.getElementById("myName").value;
    console.log(username);
    document.getElementById("myH1").textContent = `Hello ${username}`;
}
// Track  board 9 cells
let board = Array(9).fill(null);
let currentPlayer = "X"; 
let gameOver = false;

// Create a status element (for turn info)
const statusEl = document.createElement("h2");
statusEl.style.color = "white";
statusEl.textContent = "Your turn (X)";
document.body.insertBefore(statusEl, document.querySelector(".board"));

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function checkWinner() {
  for (let [a, b, c] of winPatterns) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (!board.includes(null)) return "draw";
  return null;
}
document.querySelectorAll(".cell").forEach((cellEl, i) => {
  cellEl.addEventListener("click", () => {
    if (board[i] || gameOver || currentPlayer !== "X") return; // ignore invalid clicks
    board[i] = "X";
    cellEl.textContent = "X";

    const result = checkWinner();
    if (result) return endGame(result);

    currentPlayer = "O";
    statusEl.textContent = "Computer's turn (O)";
    setTimeout(computerMove, 600); 
  });
});

function computerMove() {
  const emptyCells = board.map((val, idx) => val ? null : idx).filter(v => v !== null);
  if (emptyCells.length === 0) return;

  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  board[randomIndex] = "O";
  document.querySelectorAll(".cell")[randomIndex].textContent = "O";

  const result = checkWinner();
  if (result) return endGame(result);

  currentPlayer = "X";
  statusEl.textContent = "Your turn (X)";
}

  const restartBtn = document.createElement("button");
  restartBtn.textContent = "Play Again";
  restartBtn.style.marginTop = "10px";
  restartBtn.style.display="none"
  restartBtn.onclick = restartGame;
  document.body.appendChild(restartBtn);
function endGame(winner) {
  gameOver = true;
  restartBtn.style.display="block";
  if (winner === "draw") {
    statusEl.textContent = "It's a draw!";
  } else if (winner === "X") {
    statusEl.textContent = "You win! 🎉";
  } else {
    statusEl.textContent = "Computer wins 😈";
  }
}
function restartGame() {
  board.fill(null);
  gameOver = false;
  currentPlayer = "X";
  statusEl.textContent = "Your turn (X)";

  document.querySelectorAll(".cell").forEach(cell => (cell.textContent = ""));
  restartBtn.style.display="none"
  // const btn = document.querySelector("button:last-of-type");
  // if (btn && btn.textContent === "Play Again") btn.remove();
}
