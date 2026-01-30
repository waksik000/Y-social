// Форматировать дату в "X времени назад"
const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffSecs < 60) return 'только что';
    if (diffMins < 60) return `${diffMins} минут${pluralize(diffMins, 'а', 'ы')} назад`;
    if (diffHours < 24) return `${diffHours} часов${pluralize(diffHours, '', '')} назад`;
    if (diffDays < 7) return `${diffDays} дн${pluralize(diffDays, 'ь', 'ей')} назад`;
    if (diffWeeks < 4) return `${diffWeeks} недел${pluralize(diffWeeks, 'я', 'и')} назад`;
    if (diffMonths < 12) return `${diffMonths} месяц${pluralize(diffMonths, '', 'ов')} назад`;
    
    return `${diffYears} год${pluralize(diffYears, '', 'ов')} назад`;
};

// Вспомогательная функция для склонения
const pluralize = (count, one, few) => {
    if (count % 10 === 1 && count % 100 !== 11) return one;
    return few;
};

// Форматировать дату в "ДД.ММ.ГГГГ"
const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    return `${day}.${month}.${year}`;
};

// Форматировать дату и время "ДД.ММ.ГГГГ ЧЧ:ММ"
const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${day}.${month}.${year} ${hours}:${minutes}`;
};

// Получить только время "ЧЧ:ММ"
const formatTime = (dateString) => {
    const date = new Date(dateString);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${hours}:${minutes}`;
};

// Получить день недели
const getDayOfWeek = (dateString) => {
    const date = new Date(dateString);
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    return days[date.getDay()];
};

// Получить месяц
const getMonth = (dateString) => {
    const date = new Date(dateString);
    const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 
                    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    return months[date.getMonth()];
};

// Проверить, произошла ли дата давно (более X дней)
const isOlderThan = (dateString, days) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return diffDays > days;
};

// Проверить, сегодняшняя ли дата
const isToday = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
};

// Получить начало дня
const getStartOfDay = (dateString) => {
    const date = new Date(dateString);
    date.setHours(0, 0, 0, 0);
    return date.toISOString();
};

// Получить конец дня
const getEndOfDay = (dateString) => {
    const date = new Date(dateString);
    date.setHours(23, 59, 59, 999);
    return date.toISOString();
};

// Добавить дни к дате
const addDays = (dateString, daysToAdd) => {
    const date = new Date(dateString);
    date.setDate(date.getDate() + daysToAdd);
    return date.toISOString();
};

// Вычесть дни из даты
const subtractDays = (dateString, daysToSubtract) => {
    return addDays(dateString, -daysToSubtract);
};
