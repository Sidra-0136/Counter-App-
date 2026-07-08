
// 1. Start the counter at 0
let count = 0;

// 2. Get the elements from your HTML using their IDs
const heading = document.getElementById('heading');
const btnPlus = document.getElementById('btn1');
const btnReset = document.getElementById('btn2');
const btnMinus = document.getElementById('btn3');

// 3. Make the Plus button (+) increase the count
btnPlus.addEventListener('click', () => {
    count++;
    heading.textContent = count;
});

// 4. Make the Reset button zero out the count
btnReset.addEventListener('click', () => {
    count = 0;
    heading.textContent = count;
});

// 5. Make the Minus button (-) decrease the count
btnMinus.addEventListener('click', () => {
    if (count>0) {
        count--;
    }
    heading.textContent = count;
});
