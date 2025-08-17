// Generate divs
const divContainer = document.querySelector("#grid-Container");


function addSquares(num) {
    for (let i = 0; i < num * num; i++) {
        const square = document.createElement("div");
        square.classList.toggle("squares");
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