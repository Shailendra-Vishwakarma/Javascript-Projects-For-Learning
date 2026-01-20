const textAreaValue = document.querySelector('#input-field');
const countBtn = document.querySelector('#count-vowel');
const output = document.querySelector('.output');



countBtn.addEventListener('click', () => {
    let sentences = (textAreaValue.value).replace(/[^a-zA-Z0-9]/g, "");
    if (!sentences) {
        sentences = sentences.trim();
    }
    let count = 0;
    for (let i = 0; i < sentences.length; i++) {
        if (sentences[i] === 'a' || sentences[i] === 'o' || sentences[i] == 'e' || sentences[i] === 'i' || sentences[i] === 'u') {
            count++;
        }
    }

    output.textContent = `Vowel Count is ${count}`;

})
