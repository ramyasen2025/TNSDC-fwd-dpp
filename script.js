const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

const greetings = [
    "Hello, I'm Ramya Senthilkumar",
    "Welcome to my portfolio!",
    "I'm a web developer",
    "Let's build something amazing!"
];

const heroHeading = document.querySelector('#hero h1');
let index = 0;

function rotateGreeting() {
    heroHeading.textContent = greetings[index];
    index = (index + 1) % greetings.length;
}

setInterval(rotateGreeting, 3000);

const topBtn = document.createElement('button');
topBtn.textContent = "↑ Top";
topBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #2ECC71;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 5px;
    cursor: pointer;
    display: none;
    z-index: 999;
`;
document.body.appendChild(topBtn);

window.addEventListener('scroll', () => {
    topBtn.style.display = window.scrollY > 250 ? 'block' : 'none';
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});