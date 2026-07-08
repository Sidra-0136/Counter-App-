let count = 0;

const heading = document.getElementById('heading');
const btnPlus = document.getElementById('btn1');
const btnReset = document.getElementById('btn2');
const btnMinus = document.getElementById('btn3');

btnPlus.addEventListener('click', () => {
    count++;
    heading.textContent = count;
});

btnReset.addEventListener('click', () => {
    count = 0;
    heading.textContent = count;
});

btnMinus.addEventListener('click', () => {
    if (count>0) {
        count--;
    }
    heading.textContent = count;
});
