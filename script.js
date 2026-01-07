// STEP 1: Get elements from HTML
const counterDisplay = document.getElementById('counterDisplay');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');
const increaseBtn = document.getElementById('increaseBtn');

// STEP 2: Create variable to store the count
let count = 0;

// STEP 3: Function to update what we see on screen
function updateDisplay() {
    // Change the number shown
    counterDisplay.textContent = count;
    
    // Remove old color classes
    counterDisplay.classList.remove('zero', 'positive', 'negative');
    
    // Add correct color class
    if (count === 0) {
        counterDisplay.classList.add('zero');
    } else if (count > 0) {
        counterDisplay.classList.add('positive');
    }
}

// STEP 4: Function to increase count
function increase() {
    count = count + 1;  // Add 1
    updateDisplay();     // Update display
}

// STEP 5: Function to decrease count
function decrease() {
    // Only decrease if count is greater than 0
    if (count > 0) {
        count = count - 1;  // Subtract 1
        updateDisplay();     // Update display
    }
}

// STEP 6: Function to reset count
function reset() {
    count = 0;           // Set to 0
    updateDisplay();     // Update display
}

// STEP 7: Add event listeners (watch for clicks)
increaseBtn.addEventListener('click', increase);
decreaseBtn.addEventListener('click', decrease);
resetBtn.addEventListener('click', reset);

// BONUS: Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowUp') {
        increase();
    } else if (e.key === 'ArrowDown') {
        decrease();
    } else if (e.key === 'r' || e.key === 'R') {
        reset();
    }
});