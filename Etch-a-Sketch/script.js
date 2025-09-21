const container = document.getElementById("container");
const resetBtn = document.getElementById("resetBtn");
function createGrid(size) {
    container.innerHTML = "";
    const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.dataset.darkness = "0";

    square.addEventListener("mouseenter", () => {

        let darkness = parseInt(square.dataset.darkness);

        if (darkness === 0) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        square.dataset.color = `${r},${g},${b}`;
        square.style.backgroundColor = `rgb(${r},${g},${b})`;

        } else if (darkness < 10) {
        const [r, g, b] = square.dataset.color.split(",").map(Number);
        const factor = (10 - darkness) / 10; 
        const newR = Math.floor(r * factor);
        const newG = Math.floor(g * factor);
        const newB = Math.floor(b * factor);
        square.style.backgroundColor = `rgb(${newR},${newG},${newB})`;
        }

        if (darkness < 10) {
        square.dataset.darkness = (darkness + 1).toString();
        }
    });

    container.appendChild(square);
    }
}

resetBtn.addEventListener("click", () => {
    let newSize = parseInt(prompt("Please enter the number of squares (1 - 100):"));
    if (isNaN(newSize) || newSize < 1) alert("Default size 16"), newSize = 16;
    if (newSize > 100) alert("Size reduced to 100"), newSize = 100;

    createGrid(newSize);
});


createGrid(16);