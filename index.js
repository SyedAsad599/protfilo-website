// Retrieve dark mode state from localStorage
let darkMode = localStorage.getItem('darkMode');
const themeSwitch = document.getElementById('theme-switch');

// Function to enable dark mode
const enableDarkMode = () => {
    document.body.classList.add('darkmode');
    localStorage.setItem('darkMode', 'active');
};

// Function to disable dark mode
const disableDarkMode = () => {
    document.body.classList.remove('darkmode');
    localStorage.setItem('darkMode', 'inactive');
};

// Check initial dark mode state
if (darkMode === 'active') enableDarkMode();

// Toggle dark mode on button click
themeSwitch.addEventListener('click', () => {
    darkMode = localStorage.getItem('darkMode');
    if (darkMode !== 'active') {
        enableDarkMode();
    } else {
        disableDarkMode();
    }
});