// Сортировать массив по дате (ASC - возрастание, DESC - убывание)
const sortByDate = (array, order = 'DESC') => {
    const sorted = [...array];
    
    if (order === 'DESC') {
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
        return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }
};

// Сортировать массив по числовому полю
const sortByNumber = (array, field, order = 'DESC') => {
    const sorted = [...array];
    
    if (order === 'DESC') {
        return sorted.sort((a, b) => b[field] - a[field]);
    } else {
        return sorted.sort((a, b) => a[field] - b[field]);
    }
};

// Сортировать по количеству лайков
const sortByLikes = (array) => {
    return sortByNumber(array, 'likes', 'DESC');
};

// Сортировать по количеству комментариев
const sortByComments = (array) => {
    return sortByNumber(array, 'comments', 'DESC');
};

// Фильтровать по диапазону дат
const filterByDateRange = (array, fromDate, toDate) => {
    const from = new Date(fromDate).getTime();
    const to = new Date(toDate).getTime();
    
    return array.filter(item => {
        const itemDate = new Date(item.createdAt).getTime();
        return itemDate >= from && itemDate <= to;
    });
};

// Фильтровать по пользователю
const filterByUser = (array, userId) => {
    return array.filter(item => item.userId === userId);
};

// Фильтровать по статусу
const filterByStatus = (array, status) => {
    return array.filter(item => item.status === status);
};

// Фильтровать по видимости
const filterByVisibility = (array, visibility) => {
    return array.filter(item => item.visibility === visibility);
};

// Поиск по ключевому слову
const searchByKeyword = (array, keyword, fields = ['content', 'title']) => {
    if (!keyword || keyword.trim() === '') return array;
    
    const searchTerm = keyword.toLowerCase();
    
    return array.filter(item => {
        return fields.some(field => {
            const value = item[field];
            if (value) {
                return value.toLowerCase().includes(searchTerm);
            }
            return false;
        });
    });
};

// Поиск по хэштегу
const searchByTag = (array, tag) => {
    const tagLower = tag.toLowerCase();
    return array.filter(item => 
        item.tags && item.tags.includes(tagLower)
    );
};

// Уникальные элементы (по полю)
const getUnique = (array, field) => {
    const seen = new Set();
    return array.filter(item => {
        const value = item[field];
        if (seen.has(value)) {
            return false;
        }
        seen.add(value);
        return true;
    });
};

// Группировать элементы по полю
const groupBy = (array, field) => {
    return array.reduce((grouped, item) => {
        const key = item[field];
        if (!grouped[key]) {
            grouped[key] = [];
        }
        grouped[key].push(item);
        return grouped;
    }, {});
};

// Получить первые N элементов
const getFirst = (array, count) => {
    return array.slice(0, count);
};

// Получить последние N элементов
const getLast = (array, count) => {
    return array.slice(-count);
};

// Перемешать массив
const shuffle = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

// Найти элемент в массиве
const find = (array, predicate) => {
    return array.find(predicate) || null;
};

// Найти индекс элемента
const findIndex = (array, predicate) => {
    return array.findIndex(predicate);
};

// Проверить наличие элемента
const includes = (array, element) => {
    return array.includes(element);
};

// Объединить два массива и убрать дубликаты
const mergeLists = (array1, array2) => {
    const merged = [...array1, ...array2];
    return [...new Set(merged)];
};

// Получить общие элементы двух массивов
const getCommon = (array1, array2) => {
    return array1.filter(item => array2.includes(item));
};

// Получить разницу двух массивов
const getDifference = (array1, array2) => {
    return array1.filter(item => !array2.includes(item));
};

// Перевернуть массив
const reverse = (array) => {
    return [...array].reverse();
};

// Сумма числовых значений в массиве
const sum = (array, field) => {
    return array.reduce((total, item) => {
        return total + (item[field] || 0);
    }, 0);
};

// Среднее арифметическое
const average = (array, field) => {
    if (array.length === 0) return 0;
    return sum(array, field) / array.length;
};

// Максимальное значение
const getMax = (array, field) => {
    if (array.length === 0) return null;
    return Math.max(...array.map(item => item[field] || 0));
};

// Минимальное значение
const getMin = (array, field) => {
    if (array.length === 0) return null;
    return Math.min(...array.map(item => item[field] || 0));
};

// Пагинация
const paginate = (array, page, pageSize) => {
    const start = (page - 1) * pageSize;
    return array.slice(start, start + pageSize);
};
