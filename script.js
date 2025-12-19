const navHam = document.querySelector('.ham-menu');
const navigasi = document.querySelector('nav');
const closeBtn = document.querySelector('.close-btn');

navHam.addEventListener('click', () => {
    navigasi.classList.add('active');
})

closeBtn.addEventListener('click', () => {
    navigasi.classList.remove('active');
})

const toggleBtn = document.querySelector('.toggle-kotak');
const toggleBall = document.querySelector('.toggle-ball');
const logoAtas = document.querySelector('.logo-atas');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggleBall.classList.toggle('darkmode-toggle');
    if (document.body.classList.contains('dark-mode')) {
    logoAtas.src = "resources/logo-dark.svg";
    } else {
        logoAtas.src = 'resources/logo-light.svg';
    }
})

