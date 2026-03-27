// 1. STATE variables
let boxes = []; // Array to save the weights

let maxWeight = 0; // Forklift limit

// 2. DOM ELEMENTS 
const inputLimit = document.querySelector('#weight-limit');
const inputBox = document.querySelector('#package-weight');

const btnAdd = document.querySelector("#btn-add");

const container = document.querySelector('#package-container');

// 3. EVENT LISTENERS 

// When user changes the limit
inputLimit.addEventListener('input', (event) => {
    maxWeight = parseInt(event.target.value) || 0;
    
    findBestBoxes(); // Calculate again
});

// When user clicks 'Add'
btnAdd.addEventListener("click", () => {
    const weight = parseInt(inputBox.value);
    

    // console.log("click add button"); // testing if it works
    // console.log(weight);
    
    // Check if weight is a good number (not text, and more than 0)
    if (!isNaN(weight) && weight > 0) {
        boxes.push(weight); // Put the box in the array
         inputBox.value = ''; // Clean the input
         findBestBoxes(); // Calculate again
    }
});

// 4. THE ALGORITHM: Find the max load
// i used google translate a lot here sorry
function findBestBoxes() {
    let currentWeight = 0;

    let bestWeightRecord = 0;
    let startBox = 0; // Start pointer.
    
    let bestStart = -1; // Best start position
    let bestEnd = -1; // Best end position

    // Loop array box by box (endBox is the end pointer)
    for (let endBox = 0; endBox < boxes.length; endBox++) {
        currentWeight = currentWeight + boxes[endBox]; // Grab box weight

        // If we grab too much weight, drop first boxes until it is okay
        while (currentWeight > maxWeight && startBox <= endBox) {
            currentWeight = currentWeight - boxes[startBox]; // Remove weight
            startBox++; // Move start pointer to the right
        }

        // If this weight is good and better than the record, save it
        if (currentWeight > bestWeightRecord && currentWeight > 0) {
            bestWeightRecord = currentWeight;
            bestStart = startBox;
            bestEnd = endBox;
        }
    }

    // Send HTML
    printBoxesHTML(bestStart, bestEnd);
}

// 5. RENDER 
function printBoxesHTML(bestStart, bestEnd) {
    container.innerHTML = ''; // Clean screen

    // For each box in the array
    boxes.forEach((boxWeight, index) => {
        const divBox = document.createElement('div');
        
        // Basic CSS for all boxes
        divBox.className = 'flex items-center justify-center w-16 h-16 rounded font-bold transition-all duration-300 ';
        
        // If the box is inside the best group, paint green
        if (index >= bestStart && index <= bestEnd) {
            divBox.className += 'bg-green-500 text-white shadow-lg transform scale-110 border-2 border-green-700';
        } else {
            // If not, paint grays
            divBox.className += 'bg-gray-200 text-gray-500 border-2 border-gray-300';
        }

        divBox.textContent = boxWeight; // Put the number inside
        container.appendChild(divBox); // Show in HTML
    });
}