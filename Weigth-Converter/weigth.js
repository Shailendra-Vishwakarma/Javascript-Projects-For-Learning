const inputValue = document.querySelector('#input');
const outputValue = document.querySelector('#output');

inputValue.addEventListener('input', () => {
    let value = inputValue.value;
    let pounds = value * 2.20462;
    outputValue.innerText = pounds.toFixed(2);

})
