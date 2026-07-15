const header = document.querySelector("header");

if (header) {
    window.addEventListener("scroll", function () {
        header.classList.toggle("sticky", window.scrollY > 90);
    });
}

// menu section for mobile size
const menu = document.querySelector('#menu-icon');
const navlist = document.querySelector('.navlist');

if (menu && navlist) {
    menu.addEventListener('click', () => {
        menu.classList.toggle('bx-x');
        navlist.classList.toggle('open');
    });

    window.addEventListener('scroll', () => {
        menu.classList.remove('bx-x');
        navlist.classList.remove('open');
    });
}

// Theme toggle handling
const colorToggle = document.getElementById('color-toggle');
let currentTheme = 0; // 0 = default, 1 = blue, 2 = green, 3 = red

if (colorToggle) {
    colorToggle.addEventListener('click', () => {
        currentTheme = (currentTheme + 1) % 4; // Cycle through 4 themes

        // Remove existing themes
        document.body.classList.remove('theme-blue', 'theme-green', 'theme-red');

        // Apply new theme based on currentTheme value
        if (currentTheme === 1) {
            document.body.classList.add('theme-blue');
        } else if (currentTheme === 2) {
            document.body.classList.add('theme-green');
        } else if (currentTheme === 3) {
            document.body.classList.add('theme-red');
        }
    });
}