// Глобальное состояние приложения
let appState = {
    currentUser: null,
    users: [],
    posts: [],
    comments: [],
    notifications: []
};

// Инициализировать приложение
const initializeApp = () => {
    // Загружаем все данные из localStorage
    appState.users = loadUsers();
    appState.posts = loadPosts();
    appState.comments = loadComments();
    appState.notifications = loadNotifications();
    appState.currentUser = getCurrentUser();

    // Если это первый запуск, инициализируем тестовые данные
    if (appState.users.length === 0) {
        initializeSeedData();
        appState.users = loadUsers();
        appState.posts = loadPosts();
        appState.comments = loadComments();
        appState.currentUser = getCurrentUser();
    }

    // Проверяем, авторизирован ли пользователь
    if (appState.currentUser) {
        showMainPage();
    } else {
        showAuthPage();
    }
};

// Показать страницу авторизации
const showAuthPage = () => {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.style.display = 'flex';
        renderAuthForm();
        setupAuthTabsListener();
        setupAuthFormListener(appState);
    }
};

// Показать главную страницу
const showMainPage = () => {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.style.display = 'none';
    }

    // Отрисовываем весь контент
    renderMainPage(appState);

    // Инициализируем все слушатели событий
    initializeAllEventListeners(appState);

    // Обновляем счетчик уведомлений
    updateNotificationCount(appState.notifications, appState.currentUser);
};

// Выход из приложения
const logoutApp = () => {
    appState.currentUser = null;
    appState.users = [];
    appState.posts = [];
    appState.comments = [];
    appState.notifications = [];
    
    logout();
    location.reload();
};

// Обновить ленту
const refreshFeed = () => {
    appState.posts = loadPosts();
    appState.comments = loadComments();
    
    const feed = getFeed(appState.currentUser.id, appState.posts, appState.users, appState.currentUser);
    renderPostsList(feed, appState.currentUser, appState.users, 'postsContainer');
};

// Обновить профиль текущего пользователя
const refreshCurrentUser = () => {
    const updated = getUserById(appState.currentUser.id, appState.users);
    if (updated) {
        appState.currentUser = updated;
        setCurrentUser(updated);
        renderUserProfile(updated, updated, appState.users);
    }
};
