// Получить инициалы пользователя
const getInitials = (fullName) => {
    if (!fullName) return 'U';
    
    const names = fullName.trim().split(' ');
    return names
        .slice(0, 2)
        .map(name => name[0].toUpperCase())
        .join('');
};

// Определить цвет аватара по имени
const getAvatarColor = (fullName) => {
    const colors = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
        '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B195', '#A8D5BA'
    ];
    
    if (!fullName) return colors[0];
    
    let hash = 0;
    for (let i = 0; i < fullName.length; i++) {
        hash = fullName.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const index = Math.abs(hash) % colors.length;
    return colors[index];
};

// Проверить, пуст ли объект
const isEmpty = (obj) => {
    return obj && Object.keys(obj).length === 0;
};

// Проверить, пусто ли значение
const isEmptyValue = (value) => {
    return value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
};

// Клонировать объект глубоко
const deepClone = (obj) => {
    return JSON.parse(JSON.stringify(obj));
};

// Слить два объекта
const mergeObjects = (obj1, obj2) => {
    return {
        ...obj1,
        ...obj2
    };
};

// Получить значение из вложенного объекта
const getNestedValue = (obj, path) => {
    const parts = path.split('.');
    let value = obj;
    
    for (let part of parts) {
        if (value && typeof value === 'object') {
            value = value[part];
        } else {
            return undefined;
        }
    }
    
    return value;
};

// Установить значение вложенного объекта
const setNestedValue = (obj, path, value) => {
    const parts = path.split('.');
    const lastPart = parts.pop();
    let current = obj;
    
    for (let part of parts) {
        if (!current[part]) {
            current[part] = {};
        }
        current = current[part];
    }
    
    current[lastPart] = value;
    return obj;
};

// Преобразовать объект в URL параметры
const objectToQueryString = (obj) => {
    return Object.entries(obj)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
        .join('&');
};

// Преобразовать URL параметры в объект
const queryStringToObject = (queryString) => {
    const params = new URLSearchParams(queryString);
    const obj = {};
    
    for (let [key, value] of params) {
        obj[key] = value;
    }
    
    return obj;
};

// Задержка (для async/await)
const delay = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

// Дебаунс функция
const debounce = (func, wait) => {
    let timeout;
    
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Троттл функция
const throttle = (func, limit) => {
    let inThrottle;
    
    return function(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// Проверить, является ли значение числом
const isNumber = (value) => {
    return !isNaN(value) && typeof value === 'number';
};

// Проверить, является ли значение строкой
const isString = (value) => {
    return typeof value === 'string';
};

// Проверить, является ли значение логическим
const isBoolean = (value) => {
    return typeof value === 'boolean';
};

// Проверить, является ли значение массивом
const isArray = (value) => {
    return Array.isArray(value);
};

// Проверить, является ли значение объектом
const isObject = (value) => {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
};

// Получить тип значения
const getType = (value) => {
    if (value === null) return 'null';
    if (Array.isArray(value)) return 'array';
    return typeof value;
};

// Округлить число
const round = (number, decimals = 0) => {
    const factor = Math.pow(10, decimals);
    return Math.round(number * factor) / factor;
};

// Форматировать число как валюту
const formatCurrency = (amount, currency = 'RUB') => {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: currency
    }).format(amount);
};

// Форматировать число с разделителями
const formatNumber = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

// Сравнить две версии
const compareVersions = (v1, v2) => {
    const parts1 = v1.split('.').map(Number);
    const parts2 = v2.split('.').map(Number);
    
    for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
        const p1 = parts1[i] || 0;
        const p2 = parts2[i] || 0;
        
        if (p1 > p2) return 1;
        if (p1 < p2) return -1;
    }
    
    return 0;
};

// Выполнить функцию только один раз
const once = (func) => {
    let called = false;
    let result;
    
    return function(...args) {
        if (!called) {
            called = true;
            result = func(...args);
        }
        return result;
    };
};
