import { questionsList } from "./db.js";

// console.log(questionsList);

const question = document.querySelector('#quiz-question');
// console.log(question);
// console.log(question.textContent);

const answerOptionA = document.querySelector('#answer-options-a');
const answerOptionB = document.querySelector('#answer-options-b');
const answerOptionC = document.querySelector('#answer-options-c');
const answerOptionD = document.querySelector('#answer-options-d');
const answerElements = document.querySelectorAll('.answer');
console.log(answerElements);


console.log(answerOptionA.textContent);
console.log(answerOptionB.textContent);
console.log(answerOptionC.textContent);
console.log(answerOptionD.textContent);
const sumbitBtn = document.querySelector('#submit');
// console.log(sumbitBtn);

let score = 0;
let currentQuestion = 0;

question.innerText = questionsList[currentQuestion].question;
answerOptionA.innerText = questionsList[currentQuestion].option1;
answerOptionB.innerText = questionsList[currentQuestion].option2;
answerOptionC.innerText = questionsList[currentQuestion].option3;
answerOptionD.innerText = questionsList[currentQuestion].option4;

// console.log(questionsList[currentQuestion].question);
// console.log(questionsList[currentQuestion].option1);
// console.log(questionsList[currentQuestion].option2);
// console.log(questionsList[currentQuestion].option3);
// console.log(questionsList[currentQuestion].option4);
// console.log(questionsList[currentQuestion].answer);


sumbitBtn.addEventListener('click', () => {
    const checkedAnswer = document.querySelector('input[type="radio"]:checked');
    // console.log(checkedAnswer);
    if (!checkedAnswer) {
        alert("please select answer.")
    }
    else {
        if (checkedAnswer.nextElementSibling.textContent === questionsList[currentQuestion].answer) {
            score++;

        }
        checkedAnswer.checked = false;
        currentQuestion++;
        if (currentQuestion < questionsList.length) {
            question.innerText = questionsList[currentQuestion].question;
            answerOptionA.innerText = questionsList[currentQuestion].option1;
            answerOptionB.innerText = questionsList[currentQuestion].option2;
            answerOptionC.innerText = questionsList[currentQuestion].option3;
            answerOptionD.innerText = questionsList[currentQuestion].option4;
        }
        else{
            alert("Your score is "+score+ "/"+ questionsList.length);
        }
    }
})



