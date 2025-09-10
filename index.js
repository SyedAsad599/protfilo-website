
const darkMode = localStorage.getItem('darkMode');
const themeSwitch = document.getElementById('theme-switch');
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');
const navLinks = navbar.querySelectorAll('a');

// Initialize dark mode
if (darkMode === 'active') {
    document.body.classList.add('darkmode');
} else {
    document.body.classList.remove('darkmode');
}

// Toggle dark mode
themeSwitch.addEventListener('click', () => {
    document.body.classList.toggle('darkmode');
    localStorage.setItem('darkMode', document.body.classList.contains('darkmode') ? 'active' : 'inactive');
});

// Toggle mobile menu
menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
    });
});