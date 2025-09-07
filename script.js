const board = document.getElementById("game-board");
const restartBtn = document.getElementById("restart");
const movesText = document.getElementById("moves");

let cards = ["🍎", "🍌", "🍇", "🍓", "🍍", "🥝", "🍉", "🍒"];
let cardSet = [...cards, ...cards]; // duplicar cartas para parejas
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;

// Mezclar cartas
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startGame() {
  board.innerHTML = "";
  moves = 0;
  movesText.textContent = "Movimientos: 0";
  firstCard = null;
  secondCard = null;
  lockBoard = false;

  shuffle(cardSet).forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.textContent = "?";
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard || this.classList.contains("flipped")) return;

  this.textContent = this.dataset.symbol;
  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesText.textContent = "Movimientos: " + moves;

  checkMatch();
}

function checkMatch() {
  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    resetTurn();
    checkWin();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.textContent = "?";
      secondCard.textContent = "?";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 1000);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function checkWin() {
  const allFlipped = document.querySelectorAll(".card.flipped");
  if (allFlipped.length === cardSet.length) {
    setTimeout(() => {
      alert("🎉 ¡Ganaste en " + moves + " movimientos!");
    }, 300);
  }
}

restartBtn.addEventListener("click", startGame);

// Iniciar al cargar
startGame();
