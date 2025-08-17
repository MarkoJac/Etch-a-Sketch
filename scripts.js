// Generate divs
const divContainer = document.querySelector("#grid-Container");


function addSquares(num) {
    for (let i = 0; i < num * num; i++) {
        const square = document.createElement("div");
        square.classList.toggle("squares");
        square.style.flexBasis = `calc(100% / ${num})`;
        square.style.paddingBottom = `calc(100% / ${num})`;
        divContainer.appendChild(square);
    }
}
addSquares(16);