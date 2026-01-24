const navLinks = document.querySelectorAll('.navbar a');
const logo = document.querySelector('.logo');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navLinks.forEach(link => {
            link.style.color = 'black';
        });
        logo.style.color = 'black';
    } else {
        navLinks.forEach(link => {
            link.style.color = 'white';
        });
        logo.style.color = 'white';
    }
});
