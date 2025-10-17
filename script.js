// Get DOM elements
const currentMonthYearElement = document.getElementById('currentMonthYear');
const calendarDatesElement = document.getElementById('calendarDates');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const darkModeToggle = document.getElementById('darkModeToggle');

// Initialize current date to today's date
let currentDate = new Date();

// Function to render the calendar for the current month
function renderCalendar() {
    // Clear previous dates
    calendarDatesElement.innerHTML = '';

    // Get current month and year from `currentDate` object
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth(); // 0-indexed (0 for January)

    // Set the month and year display
    currentMonthYearElement.textContent = new Date(year, month).toLocaleString('en-US', {
        month: 'long',
        year: 'numeric'
    });

    // Get the first day of the month (0 for Sunday, 1 for Monday, etc.)
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // Get the number of days in the current month
    // By setting day to 0 of the *next* month, we get the last day of the *current* month.
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Get today's actual date for highlighting
    const today = new Date();
    const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

    // Add empty divs for the days before the 1st of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.classList.add('empty');
        calendarDatesElement.appendChild(emptyDiv);
    }

    // Add divs for each day of the month
    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.textContent = i;

        // Highlight the current day if it matches today's date
        if (isCurrentMonth && i === today.getDate()) {
            dayDiv.classList.add('current-day');
        }

        calendarDatesElement.appendChild(dayDiv);
    }
}

// Event listener for previous month button
prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

// Event listener for next month button
nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Dark Mode Toggle Logic
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    // Save user preference to localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

// Event listener for dark mode toggle button
darkModeToggle.addEventListener('click', toggleDarkMode);

// Check for saved theme preference on page load
function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        // Default to light theme if no preference or 'light' is saved
        document.body.classList.remove('dark-mode');
    }
}

// Initialize the calendar and load theme preference when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadThemePreference();
    renderCalendar();
});