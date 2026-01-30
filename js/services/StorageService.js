// Сохранить пользователей в localStorage
const saveUsers = (users) => {
    try {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
        return true;
    } catch (error) {
        console.error('Ошибка при сохранении пользователей:', error);
        return false;
    }
};

// Загрузить пользователей из localStorage
const loadUsers = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.USERS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Ошибка при загрузке пользователей:', error);
        return [];
    }
};

// Сохранить посты в localStorage
const savePosts = (posts) => {
    try {
        localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
        return true;
    } catch (error) {
        console.error('Ошибка при сохранении постов:', error);
        return false;
    }
};

// Загрузить посты из localStorage
const loadPosts = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.POSTS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Ошибка при загрузке постов:', error);
        return [];
    }
};

// Сохранить комментарии в localStorage
const saveComments = (comments) => {
    try {
        localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(comments));
        return true;
    } catch (error) {
        console.error('Ошибка при сохранении комментариев:', error);
        return false;
    }
};

// Загрузить комментарии из localStorage
const loadComments = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.COMMENTS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Ошибка при загрузке комментариев:', error);
        return [];
    }
};

// Сохранить уведомления в localStorage
const saveNotifications = (notifications) => {
    try {
        localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
        return true;
    } catch (error) {
        console.error('Ошибка при сохранении уведомлений:', error);
        return false;
    }
};

// Загрузить уведомления из localStorage
const loadNotifications = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Ошибка при загрузке уведомлений:', error);
        return [];
    }
};

// Сохранить текущего пользователя
const setCurrentUser = (user) => {
    try {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
        return true;
    } catch (error) {
        console.error('Ошибка при сохранении текущего пользователя:', error);
        return false;
    }
};

// Получить текущего пользователя
const getCurrentUser = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Ошибка при загрузке текущего пользователя:', error);
        return null;
    }
};

// Удалить текущего пользователя (выход)
const logout = () => {
    try {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        return true;
    } catch (error) {
        console.error('Ошибка при выходе:', error);
        return false;
    }
};

// Загрузить все данные
const loadAllData = () => {
    return {
        users: loadUsers(),
        posts: loadPosts(),
        comments: loadComments(),
        notifications: loadNotifications(),
        currentUser: getCurrentUser()
    };
};

// Сохранить все данные
const saveAllData = (users, posts, comments, notifications) => {
    return saveUsers(users) &&
           savePosts(posts) &&
           saveComments(comments) &&
           saveNotifications(notifications);
};

// Очистить все данные
const clearAllData = () => {
    try {
        localStorage.removeItem(STORAGE_KEYS.USERS);
        localStorage.removeItem(STORAGE_KEYS.POSTS);
        localStorage.removeItem(STORAGE_KEYS.COMMENTS);
        localStorage.removeItem(STORAGE_KEYS.NOTIFICATIONS);
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        return true;
    } catch (error) {
        console.error('Ошибка при очистке данных:', error);
        return false;
    }
};

// Экспортировать данные (JSON)
const exportData = () => {
    const data = {
        users: loadUsers(),
        posts: loadPosts(),
        comments: loadComments(),
        notifications: loadNotifications(),
        exportDate: new Date().toISOString()
    };

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ysocial_export_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
};

// Импортировать данные (JSON)
const importData = (jsonData) => {
    try {
        const data = JSON.parse(jsonData);

        if (data.users) saveUsers(data.users);
        if (data.posts) savePosts(data.posts);
        if (data.comments) saveComments(data.comments);
        if (data.notifications) saveNotifications(data.notifications);

        return true;
    } catch (error) {
        console.error('Ошибка при импорте данных:', error);
        return false;
    }
};
