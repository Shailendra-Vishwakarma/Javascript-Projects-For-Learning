const passwordInput = document.querySelector('#password-input');
const passwordLength = document.querySelector('#pwd-length');
const upperCase = document.querySelector('#password-uppercase');
const lowerCase = document.querySelector('#password-lowercase');
const number = document.querySelector('#password-number');
const specialChars = document.querySelector('#password-special-character');
const copyBtn = document.querySelector('#pass-copy-btn');
const generateBtn = document.querySelector('#generate-password-button');
// console.log(passwordInput);
// console.log(generateBtn);
// console.log(upperCase);
// console.log(lowerCase);
console.log(specialChars);


const upperCaseStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowerCaseStr = 'abcdefghijklmnopqrstuvwxyz';
const numberStr = '0123456789';
const symbolStr = '!@#$%^&*()_+-=[]{}|;:';
let password = '';

generateBtn.addEventListener('click', () => {
    let str = '';
    if (upperCase.checked) {
        str += upperCaseStr;
    }
    if (lowerCase.checked) {
        str += lowerCaseStr;
    }
    if (number.checked) {
        str += numberStr;
    }
    if (specialChars.checked) {
        str += symbolStr;
    }
    password='';
    for (let i = 0; i < passwordLength.value; i++) {
        const randomIndex = Math.floor(Math.random() * str.length);
        console.log(randomIndex);
        
        password += str[randomIndex];
    }
    passwordInput.value = password;
    console.log(password);
    
})

copyBtn.addEventListener('click',()=>{
    if(password ===''){
        alert("Please Generate Password !")
    }
    if(password!==''){
        navigator.clipboard.writeText(password);
        alert("Password Copied to Clicpboard !");
    }
})