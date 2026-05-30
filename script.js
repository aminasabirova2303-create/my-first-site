// ==========================================
// ЛОГІКА ПЕРЕМИКАННЯ ТЕМИ
// ==========================================
const themeButton = document.getElementById('theme-toggle');

themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
        themeButton.textContent = 'Увімкнути темну тему';
    } else {
        themeButton.textContent = 'Увімкнути світлу тему';
    }
});

// ==========================================
// НОВА ЛОГІКА: ЖИВИЙ ГОДИННИК ТА ДАТА
// ==========================================
function updateDateTime() {
    const clockElement = document.getElementById('datetime-clock');
    
    // Перевіряємо, чи є взагалі такий елемент на поточній сторінці
    if (!clockElement) return;

    const now = new Date();

    // Форматуємо день, місяць та рік (наприклад: 30.05.2026)
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Місяці починаються з 0
    const year = now.getFullYear();

    // Форматуємо години, хвилини та секунди (наприклад: 17:45:02)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    // Збираємо все докупи та виводимо в HTML
    clockElement.textContent = `${day}.${month}.${year} | ${hours}:${minutes}:${seconds}`;
}

// Запускаємо функцію відразу при завантаженні сторінки
updateDateTime();

// Змушуємо її виконуватися знову кожну 1 секунду (1000 мілісекунд)
setInterval(updateDateTime, 1000);