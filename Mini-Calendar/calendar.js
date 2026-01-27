const month = document.querySelector('.month');
const weekday = document.querySelector('.weekday');
const day = document.querySelector('.day');
const year = document.querySelector('.year');

window.addEventListener('DOMContentLoaded', () => {
    date = new Date();
    // console.log("month"+ date.toLocaleString('default', { month: 'long' }));
    month.textContent = date.toLocaleString('default', { month: 'long' });
    weekday.textContent = date.toLocaleString('default', { weekday: 'long' });
    day.textContent = date.getUTCDate();
    year.textContent = date.getFullYear()

})

