// Generate divs
const divContainer = document.querySelector("#grid-Container");


function addSquares(num) {
    for (let i = 0; i < num * num; i++) {
        const square = document.createElement("div");
        square.classList.add("squares");
        square.style.flexBasis = `calc(100% / ${num} - 1px)`;
        square.style.paddingBottom = `calc(100% / ${num} - 1px)`;
        divContainer.appendChild(square);
    }
}
addSquares(16);

const sizeButton = document.querySelector("#grid-size");

sizeButton.addEventListener("click", function(){
    let input = prompt("Enter a number 1-100");
    let num = +input;
    if (input === "null" || input === "undefined" || input ==="0" || num > 100) {
        return;
    } 
    divContainer.replaceChildren();
    addSquares(num);
})

// Create function to change color of squares
function getRandomColor(){
    const r = Math.floor(Math.random() * 256 + 1);
    const g = Math.floor(Math.random() * 256 + 1);
    const b = Math.floor(Math.random() * 256 + 1);
    return `rgb(${r},${g},${b})`;
}

let colorMode = "rainbow";

function colorChange(event) {

    switch (colorMode) {
        case "black":
            event.target.style.backgroundColor = "black";
            break;

        case "rainbow":
            if (event.target.classList.contains("squares")) {
            event.target.style.backgroundColor = getRandomColor();
            }
            break;

        default:
            event.target.style.backgroundColor = "black";   
    }
}

divContainer.addEventListener("mouseover", colorChange);