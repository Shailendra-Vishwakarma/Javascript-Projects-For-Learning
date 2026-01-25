const scrollbar = document.querySelector('.scrollbar');
const scrollContainer = document.querySelector('.scrollbar-container');

// console.log(scrollbar,scrollContainer);
window.addEventListener('scroll', () => {
    // console.log("scrollY"+window.scrollY);  
    // console.log("innerHeight"+window.innerHeight);
    // console.log("scrollheight"+document.body.scrollHeight);

    let percentage = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    // console.log(percentage);

    scrollbar.style.width = percentage + '%';


})
