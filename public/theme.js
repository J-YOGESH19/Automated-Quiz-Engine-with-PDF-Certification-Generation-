function toggleTheme() {
    const isDark = document.body.classList.toggle('dark');
    document.getElementById('theme-icon').textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
        document.body.classList.add('dark');
        const icon = document.getElementById('theme-icon');
        if (icon) icon.textContent = '☀️';
    }
}

loadTheme();