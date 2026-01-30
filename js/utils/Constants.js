const USER_STATUS = {
    ONLINE: 'online',
    OFFLINE: 'offline',
    AWAY: 'away',
}

const POST_STATUS = {
    PUBLISHED: 'published',
    DRAFT: 'draft',
    DELETED: 'deleted',
}

const POST_VISIBILITY = {
    PUBLIC: 'public',// Видят все
    FRIENDS: 'friends',// Видят только друзья
    PRIVATE: 'private',// Видит только владелец
}


const NOTIFICATION_TYPE = {
    LIKE: 'like',
    COMMENT: 'comment',
    FOLLOW: 'follow',
    MENTION: 'mention',
}


const STORAGE_KEYS = {
    USERS: 'ysocial_users',
    POSTS: 'ysocial_posts',
    COMMENTS: 'ysocial_comments',
    CURRENT_USER: 'ysocial_currentUser',
    NOTIFICATIONS: 'ysocial_notifications',
}


const MAX_LENGTHS = {
    USERNAME: 30,
    EMAIL: 100,
    PASSWORD: 50,
    POST_CONTENT: 5000,
    COMMENT_CONTENT: 500,
    BIO: 500,
    FULL_NAME: 100
}


const MESSAGES = {
    SUCCESS:{
        POST_CREATED: 'Пост опубликован',
        USER_CREATED: 'Аккаунт создан',
        PROFILE_UPDATED: 'Профиль обновлен',
    },

    ERROR: {
        EMPTY_POST: 'Пост не может быть пустым',
        INVALID_EMAIL: 'Неверный формат email',
        USERNAME_EXISTS: 'Имя пользователя уже занято',
    }
}


const DEFAULTS = {
  AVATAR_URL: "assets/avatars/default.png",
  COVER_URL: "assets/images/default-cover.jpg",
  POSTS_PER_PAGE: 10,
  SEARCH_DEBOUNCE_MS: 300,
};