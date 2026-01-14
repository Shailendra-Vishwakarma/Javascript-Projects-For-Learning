const inputField=document.querySelector('#password-input')
const outputField=document.querySelector('#password-massage')

// console.log(inputField, outputField);
inputField.addEventListener('input',()=>{
    // console.log(inputField.value);
    let password=inputField.value
    if(password.length < 8){
        outputField.innerText="Password is too short !"
        outputField.style.color='red'
    }
    else{
        outputField.innerText="Password is enough long."
        outputField.style.color='green'

        if(password.search(/[a-z]/)===-1){
            outputField.innerText="Password is missing lower case letter."
            outputField.style.color='red'
        }
        else if(password.search(/[A-Z]/)===-1){
            outputField.innerText="Password is missing upper case letter."
            outputField.style.color='red'
        }
        else if(password.search(/[0-9]/)===-1){
            outputField.innerText="Password is missing numeric digit."
            outputField.style.color='red'
        }
        else if(password.search(/[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\\/~`]/) === -1){
            outputField.innerText="Password is missing special character."
            outputField.style.color='red'
        }
        else{
            outputField.innerText="Password is Strong."
            outputField.style.color='green'
        }
    }
    
})
