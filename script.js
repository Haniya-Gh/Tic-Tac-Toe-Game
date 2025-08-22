let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector("#msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let gameOver = false;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerHTML === "" && !gameOver) {
      if (turnO) {
        box.innerHTML = "O";
        turnO = false;
      } else {
        box.innerHTML = "X";
        turnO = true;
      }
      box.disabled = true;
      checkWinner();
    }
  });
});

const showWinner = (winner) => {
  msg.innerHTML = `🎉 Congratulations, Winner is ${winner}! 🎉`;
  msgContainer.classList.remove("hidden");
  gameOver = true;
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerHTML;
    let pos2 = boxes[pattern[1]].innerHTML;
    let pos3 = boxes[pattern[2]].innerHTML;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      showWinner(pos1);
      boxes.forEach(box => box.disabled = true);
      return;
    }
  }
};

const resetGame = () => {
  turnO = true;
  gameOver = false;
  boxes.forEach((box) => {
    box.innerHTML = "";
    box.disabled = false;
  });
  msgContainer.classList.add("hidden");
};

// Reset buttons
resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);
