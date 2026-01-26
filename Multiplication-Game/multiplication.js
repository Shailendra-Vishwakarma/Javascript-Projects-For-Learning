const num1 = document.querySelector('#num1');
const num2 = document.querySelector('#num2');
const scoreVal = document.querySelector('#score-value');
const inputVal = document.querySelector('#input');

const levelSelect = document.getElementById("level");
let level = levelSelect;
levelSelect.addEventListener("change", () => {
    level = Number(levelSelect.value);
    num1.textContent = Math.floor(Math.random() * level);
    num2.textContent = Math.floor(Math.random() * level);
});
const submit = document.querySelector('#submit');

let score = 0;
submit.addEventListener('click', () => {
    let inputV = Number(inputVal.value);
    let n1 = Number(num1.textContent)
    let n2 = Number(num2.textContent)
    if (inputV === (n1 * n2)) {
        score++;
        scoreVal.textContent = score;
        num1.textContent = Math.floor(Math.random() * level);
        num2.textContent = Math.floor(Math.random() * level);
        inputVal.value = "";

    }
    else {
        score--;
        scoreVal.textContent = score;
        num1.textContent = Math.floor(Math.random() * level);
        num2.textContent = Math.floor(Math.random() * level);
        inputVal.value = "";
    }

})

