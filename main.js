const root = document.querySelector(".root");
const resetBtn = document.querySelector(".reset-btn");
const resizeBtn = document.querySelector(".resize-btn");

let numberOfSquares = 49;
let w = 400 / numberOfSquares;

function renderSquares(numberOfSquares) {
  let w = 400 / numberOfSquares;
  for (let i = 0; i < numberOfSquares; i++) {
    const line = document.createElement("div");
    line.className = "line";
    root.appendChild(line);

    for (let j = 0; j < numberOfSquares; j++) {
      const square = document.createElement("div");
      square.className = "square";
      square.style.width = `${w}px`;
      square.style.height = `${w}px`;
      line.appendChild(square);
    }
  }
}

renderSquares(numberOfSquares);

function generateRandomColor() {
  let values = [];
  values[0] = Math.floor(Math.random() * 255);
  values[1] = Math.floor(Math.random() * 255);
  values[2] = Math.floor(Math.random() * 255);
  let color = `rgb(${values[0]}, ${values[1]}, ${values[2]})`;
  return color;
}

function colorChanger() {
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.addEventListener("mouseover", (event) => {
      event.target.style.backgroundColor = generateRandomColor();
    });
  });
}

colorChanger();

function handleReset() {
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.style.backgroundColor = "white";
  });
}

function handleResize() {
  const numberOfSquares1 = prompt("Enter row/column of the grid: ");
  root.replaceChildren();
  renderSquares(Number(numberOfSquares1));
  colorChanger();
}

resetBtn.addEventListener("click", handleReset);
resizeBtn.addEventListener("click", handleResize);
