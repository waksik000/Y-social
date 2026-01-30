// Обрезать строку до N символов
const truncate = (str, maxLength) => {
    if (!str) return '';
    if (str.length <= maxLength) return str;
    return str.substring(0, maxLength) + '...';
};

// Экранировать HTML специальные символы
const escapeHTML = (str) => {
    if (!str) return '';
    
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
};

// Убрать HTML теги
const stripHTML = (str) => {
    if (!str) return '';
    
    const div = document.createElement('div');
    div.innerHTML = str;
    return div.textContent || div.innerText || '';
};

// Заменить переносы строк на <br>
const replaceLineBreaks = (str) => {
    if (!str) return '';
    return str.replace(/\n/g, '<br>');
};

// Сделать первую букву заглавной
const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
};

// Сделать все буквы строки заглавными
const toUpperCase = (str) => {
    return str ? str.toUpperCase() : '';
};

// Сделать все буквы строки прописными
const toLowerCase = (str) => {
    return str ? str.toLowerCase() : '';
};

// Убрать пробелы в начале и конце
const trim = (str) => {
    return str ? str.trim() : '';
};

// Заменить все вхождения подстроки
const replaceAll = (str, search, replace) => {
    if (!str) return '';
    return str.split(search).join(replace);
};

// Вернуть первые N символов
const getFirstChars = (str, count) => {
    if (!str) return '';
    return str.substring(0, count);
};

// Вернуть последние N символов
const getLastChars = (str, count) => {
    if (!str) return '';
    return str.substring(str.length - count);
};

// Проверить, содержит ли строка подстроку (case-insensitive)
const contains = (str, search) => {
    if (!str || !search) return false;
    return str.toLowerCase().includes(search.toLowerCase());
};

// Генерировать случайную строку
const generateRandomString = (length = 10) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return result;
};

// Создать slug из текста
const slugify = (str) => {
    if (!str) return '';
    
    return str
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
};

// Подсчитать слова в строке
const countWords = (str) => {
    if (!str) return 0;
    return str.trim().split(/\s+/).length;
};

// Подсчитать символы
const countCharacters = (str) => {
    return str ? str.length : 0;
};

// Проверить палиндром
const isPalindrome = (str) => {
    if (!str) return false;
    const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return clean === clean.split('').reverse().join('');
};

// Выделить текст жирным
const bold = (str) => {
    if (!str) return '';
    return `<strong>${escapeHTML(str)}</strong>`;
};

// Выделить текст курсивом
const italic = (str) => {
    if (!str) return '';
    return `<em>${escapeHTML(str)}</em>`;
};

// Подчеркнуть текст
const underline = (str) => {
    if (!str) return '';
    return `<u>${escapeHTML(str)}</u>`;
};
