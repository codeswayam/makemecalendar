document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const localStorageKey = 'themePreference'; // Key for localStorage

    // Function to apply the theme to the body
    function applyTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            themeToggleBtn.textContent = '☀️ Light Mode'; // Update button text for UX
            themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            body.classList.remove('dark-mode');
            themeToggleBtn.textContent = '🌙 Dark Mode'; // Update button text for UX
            themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    // Initialize theme on page load
    const savedTheme = localStorage.getItem(localStorageKey);

    if (savedTheme) {
        // If a preference is saved, use it
        applyTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // If no preference saved, check system preference
        applyTheme('dark');
        // Do not save to localStorage here, let it be system-controlled until user interacts
    } else {
        // Default to light mode if no preference and system is not dark
        applyTheme('light');
    }

    // Event listener for the theme toggle button
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            // Currently dark, switch to light
            applyTheme('light');
            localStorage.setItem(localStorageKey, 'light');
        } else {
            // Currently light, switch to dark
            applyTheme('dark');
            localStorage.setItem(localStorageKey, 'dark');
        }
    });

    // Optional: Listen for changes in system preference, but only if user hasn't made a choice
    // This makes the site react dynamically to OS theme changes if the user hasn't explicitly set a theme
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
        if (!localStorage.getItem(localStorageKey)) { // Only react if user hasn't manually set a preference
            if (event.matches) {
                applyTheme('dark');
            } else {
                applyTheme('light');
            }
        }
    });
});