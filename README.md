# YSocial - Социальная сеть

## 📋 Описание проекта

**YSocial** — это полнофункциональная социальная сеть, разработанная на чистом JavaScript (ES6+), HTML5 и CSS3. Проект представляет собой пет-проект для демонстрации навыков полнофункциональной разработки с фокусом на клиентской части (Frontend), работу с DOM, локальным хранилищем данных и создание интерактивного пользовательского интерфейса.

### Назначение проекта

Применение и демонстрация знаний в следующих областях:
- Объектно-ориентированное программирование на JavaScript
- Работа с DOM API и Event Listeners
- LocalStorage для персистентного хранения данных
- Валидация форм и обработка ошибок
- Сортировка, фильтрация и поиск данных
- Создание адаптивного и отзывчивого интерфейса
- Модульная архитектура кода

---

## 🏗️ Структура проекта

```
Ysocial/
│
├── README.md                      # Документация проекта
├── index.html                     # Главная страница приложения
├── styles/
│   ├── main.css                   # Основные стили
│   ├── responsive.css             # Адаптивные стили
│   ├── components.css             # Стили компонентов
│   └── animations.css             # Анимации и переходы
│
├── js/
│   ├── app.js                     # Главный файл приложения
│   ├── models/
│   │   ├── User.js                # Модель пользователя
│   │   ├── Post.js                # Модель поста
│   │   └── Comment.js             # Модель комментария
│   │
│   ├── services/
│   │   ├── StorageService.js      # Работа с localStorage
│   │   ├── ValidationService.js   # Валидация данных
│   │   ├── UserService.js         # Сервис управления пользователями
│   │   └── PostService.js         # Сервис управления постами
│   │
│   ├── ui/
│   │   ├── Renderer.js            # Отрисовка компонентов
│   │   ├── FormHandler.js         # Обработчик форм
│   │   ├── EventManager.js        # Управление событиями
│   │   └── NotificationManager.js # Уведомления пользователю
│   │
│   ├── utils/
│   │   ├── DateUtils.js           # Утилиты для работы с датами
│   │   ├── StringUtils.js         # Утилиты для работы со строками
│   │   ├── ArrayUtils.js          # Утилиты для работы с массивами
│   │   ├── Constants.js           # Константы приложения
│   │   └── Helpers.js             # Вспомогательные функции
│   │
│   └── init.js                    # Инициализация приложения
│
├── assets/
│   ├── images/                    # Изображения и иконки
│   ├── avatars/                   # Аватары пользователей
│   └── icons/                     # SVG иконки
│
└── data/
    └── seed-data.js               # Тестовые данные для инициализации

```

---

## 🔧 Зависимости

Проект использует **только встроенные API браузера** и не требует установки внешних библиотек (Zero Dependencies):

### Встроенные технологии:
- **JavaScript ES6+** — язык программирования
- **DOM API** — работа с документом
- **LocalStorage API** — сохранение данных в браузере
- **Fetch API** — может использоваться для будущих запросов к серверу
- **Event API** — обработка событий пользователя
- **JSON** — сериализация данных

### Браузерная совместимость:
- ✅ Google Chrome (v90+)
- ✅ Mozilla Firefox (v88+)
- ✅ Microsoft Edge (v90+)
- ✅ Safari (v14+)

---

## 💾 Объектная модель данных

### 1. User (Пользователь)

```javascript
/**
 * Объект пользователя социальной сети
 * @typedef {Object} User
 * @property {string} id - Уникальный идентификатор (UUID)
 * @property {string} username - Имя пользователя (уникальное)
 * @property {string} email - Email пользователя
 * @property {string} fullName - Полное имя
 * @property {string} bio - Биография (до 500 символов)
 * @property {string} avatarUrl - URL аватара
 * @property {string} coverUrl - URL обложки профиля
 * @property {number} followers - Количество подписчиков
 * @property {number} following - Количество подписок
 * @property {Date} createdAt - Дата регистрации
 * @property {Date} updatedAt - Дата обновления профиля
 * @property {boolean} isVerified - Верифицирован ли пользователь
 * @property {array} followingList - Массив ID подписок
 * @property {array} followersList - Массив ID подписчиков
 */
```

### 2. Post (Пост)

```javascript
/**
 * Объект поста в социальной сети
 * @typedef {Object} Post
 * @property {string} id - Уникальный идентификатор (UUID)
 * @property {string} userId - ID автора поста
 * @property {string} content - Текстовое содержимое поста
 * @property {array} images - Массив URL изображений
 * @property {array} tags - Массив хэштегов
 * @property {array} mentions - Массив упоминаний пользователей
 * @property {number} likes - Количество лайков
 * @property {array} likedBy - Массив ID пользователей, лайкнувших пост
 * @property {number} comments - Количество комментариев
 * @property {number} reposts - Количество репостов
 * @property {string} visibility - Видимость (public/private/friends)
 * @property {Date} createdAt - Дата создания
 * @property {Date} updatedAt - Дата редактирования
 * @property {string} location - Место создания поста (опционально)
 * @property {string} mood - Настроение (опционально)
 */
```

### 3. Comment (Комментарий)

```javascript
/**
 * Объект комментария к посту
 * @typedef {Object} Comment
 * @property {string} id - Уникальный идентификатор
 * @property {string} postId - ID поста, к которому привязан комментарий
 * @property {string} userId - ID автора комментария
 * @property {string} content - Текст комментария
 * @property {number} likes - Количество лайков комментария
 * @property {array} likedBy - Массив ID пользователей, лайкнувших комментарий
 * @property {array} replies - Массив ответов (вложенные комментарии)
 * @property {Date} createdAt - Дата создания
 * @property {Date} updatedAt - Дата редактирования
 * @property {boolean} isEdited - Был ли отредактирован комментарий
 */
```

### 4. Notification (Уведомление)

```javascript
/**
 * Объект уведомления пользователю
 * @typedef {Object} Notification
 * @property {string} id - Уникальный идентификатор
 * @property {string} userId - ID получателя уведомления
 * @property {string} type - Тип уведомления (like/comment/follow/mention)
 * @property {string} fromUserId - ID пользователя, вызвавшего уведомление
 * @property {string} relatedPostId - ID связанного поста (если применимо)
 * @property {string} message - Текст уведомления
 * @property {boolean} isRead - Прочитано ли уведомление
 * @property {Date} createdAt - Дата создания
 */
```

---

## ⚙️ Основной функционал

### 1. Управление пользователями

#### ✅ Функции:
- **Регистрация и авторизация** — создание нового аккаунта с валидацией данных
- **Профиль пользователя** — просмотр и редактирование информации о себе
- **Поиск пользователей** — быстрый поиск по имени или username
- **Система подписок** — подписка/отписка от пользователей
- **Блокировка пользователей** — блокировка нежелательных пользователей

#### 🔧 Реализуемые методы:
```javascript
// UserService.js
- createUser(userData)          // Создать нового пользователя
- getUserById(userId)            // Получить пользователя по ID
- updateUserProfile(userId, data) // Обновить профиль
- deleteUser(userId)             // Удалить аккаунт
- searchUsers(query)             // Поиск пользователей
- followUser(userId, targetId)   // Подписаться на пользователя
- unfollowUser(userId, targetId) // Отписаться от пользователя
- getFollowers(userId)           // Получить подписчиков
- getFollowing(userId)           // Получить подписки
- blockUser(userId, targetId)    // Заблокировать пользователя
```

### 2. Управление постами

#### ✅ Функции:
- **Создание постов** — опубликовать новый пост с текстом и изображениями
- **Редактирование постов** — изменить содержимое опубликованного поста
- **Удаление постов** — удалить свой пост
- **Лайки** — поставить/убрать лайк на пост
- **Фид** — отображение постов подписок в хронологическом порядке
- **Комментарии** — комментирование постов

#### 🔧 Реализуемые методы:
```javascript
// PostService.js
- createPost(userId, content, images) // Создать новый пост
- getPostById(postId)                  // Получить пост по ID
- updatePost(postId, newContent)       // Отредактировать пост
- deletePost(postId)                   // Удалить пост
- getUserPosts(userId)                 // Получить все посты пользователя
- getFeed(userId)                      // Получить ленту пользователя
- likePost(postId, userId)             // Лайкнуть пост
- unlikePost(postId, userId)           // Убрать лайк с поста
- getPostComments(postId)              // Получить все комментарии к посту
- addComment(postId, userId, content)  // Добавить комментарий
- deleteComment(postId, commentId)     // Удалить комментарий
```

### 3. Система фильтрации и поиска

#### ✅ Функции:
- **Поиск постов** — поиск по ключевым словам, хэштегам
- **Фильтрация по датам** — отображение постов за период
- **Фильтрация по типам** — только текст, только фото, видео
- **Сортировка** — по дате, по лайкам, по комментариям

#### 🔧 Алгоритмы:
```javascript
// ArrayUtils.js
- sortByDate(array, order)       // Сортировка по дате (ASC/DESC)
- sortByLikes(array)              // Сортировка по количеству лайков
- sortByComments(array)           // Сортировка по количеству комментариев
- filterByDateRange(array, from, to) // Фильтрация по диапазону дат
- filterByTag(array, tag)         // Фильтрация по хэштегу
- filterByUser(array, userId)     // Фильтрация постов пользователя
- searchByKeyword(array, keyword) // Поиск с частичным совпадением
- searchByHashtag(array, tag)     // Поиск по хэштегу
```

### 4. Взаимодействие с DOM

#### ✅ Элементы интерфейса:
- **Форма регистрации** — поля для email, пароля, имени
- **Форма создания поста** — текстовая область, загрузка изображений, кнопка отправки
- **Карточка поста** — отображение автора, содержимого, лайков, комментариев
- **Лента постов** — список постов с бесконечной прокруткой
- **Профиль пользователя** — аватар, биография, статистика
- **Комментарии** — вложенные комментарии с ответами
- **Уведомления** — всплывающие уведомления о действиях

#### 🔧 Основные обработчики:
```javascript
// EventManager.js
- setupFormListeners()          // Инициализация обработчиков форм
- setupPostInteraction()        // Лайки, комментарии на постах
- setupProfileEvents()          // События профиля
- setupSearchListener()         // Поиск пользователей и постов
- setupNavigationEvents()       // Навигация между страницами
- setupImageUpload()            // Загрузка изображений
- setupInfiniteScroll()         // Бесконечная прокрутка ленты
```

### 5. Система хранения данных

#### ✅ LocalStorage структура:
```javascript
{
  "ysocial_users": [...],           // Массив всех пользователей
  "ysocial_posts": [...],           // Массив всех постов
  "ysocial_comments": [...],        // Массив всех комментариев
  "ysocial_notifications": [...],   // Массив уведомлений
  "ysocial_currentUser": {...},     // Текущий залогиненный пользователь
  "ysocial_settings": {...},        // Настройки приложения
  "ysocial_lastSync": "2025-01-30" // Дата последней синхронизации
}
```

#### 🔧 Методы сохранения:
```javascript
// StorageService.js
- saveUsers(users)              // Сохранить пользователей
- loadUsers()                   // Загрузить пользователей
- savePosts(posts)              // Сохранить посты
- loadPosts()                   // Загрузить посты
- saveComments(comments)        // Сохранить комментарии
- loadComments()                // Загрузить комментарии
- saveCurrentUser(user)         // Сохранить текущего пользователя
- getCurrentUser()              // Получить текущего пользователя
- clearAllData()                // Очистить все данные
- exportData()                  // Экспортировать данные (JSON)
- importData(data)              // Импортировать данные (JSON)
```

### 6. Валидация и обработка ошибок

#### ✅ Проверки валидации:

**Пользователь:**
- ✓ Email валиден (regex проверка)
- ✓ Username не содержит недопустимых символов
- ✓ Пароль минимум 6 символов
- ✓ Username уникален
- ✓ Email уникален

**Пост:**
- ✓ Содержимое не пусто и не превышает 5000 символов
- ✓ Изображения имеют правильный формат
- ✓ Размер файлов не превышает лимит

**Комментарий:**
- ✓ Текст не пусто и не превышает 500 символов
- ✓ Существует связанный пост

#### 🔧 Методы валидации:
```javascript
// ValidationService.js
- validateEmail(email)          // Проверить email
- validateUsername(username)    // Проверить username
- validatePassword(password)    // Проверить пароль
- validatePostContent(content)  // Проверить содержимое поста
- validateImage(file)           // Проверить изображение
- checkUsernameUniqueness(username) // Проверить уникальность username
- checkEmailUniqueness(email)   // Проверить уникальность email
- getValidationErrors()         // Получить список ошибок валидации
```

### 7. UX улучшения

#### ✅ Функции:

- **Цветовая маркировка** — различные цвета для разных типов постов/уведомлений
- **Индикаторы статуса** — "онлайн", "последнее посещение"
- **Счетчики** — количество подписчиков, лайков, комментариев
- **Анимации** — плавные переходы при загрузке постов
- **Всплывающие уведомления** — Toast-уведомления о действиях
- **Темная тема** — поддержка светлой/темной темы оформления
- **Клавиатурные сочетания** — горячие клавиши для быстрых действий
- **Поддержка emoji** — безопасное отображение эмодзи в постах

---

## 📱 Адаптивный дизайн

### Точки разрывов (Breakpoints):

```css
/* Мобильные устройства */
@media (max-width: 480px) { }    /* Экраны от 320px до 480px */

/* Планшеты */
@media (max-width: 768px) { }    /* Экраны от 481px до 768px */

/* Ноутбуки */
@media (max-width: 1024px) { }   /* Экраны от 769px до 1024px */

/* Десктопы */
@media (min-width: 1025px) { }   /* Экраны 1025px и больше */
```

### Адаптивные элементы:
- 📱 Навигация трансформируется в мобильное меню-гамбургер
- 📱 Колонки ленты укладываются в одну на мобильных
- 📱 Кнопки и поля формы увеличиваются для удобства прикосновения
- 📱 Изображения масштабируются в зависимости от размера экрана
- 📱 Шрифты адаптируются для лучшей читаемости

---

## 🎯 Начало работы

### 1. Клонирование и открытие проекта

```bash
# Клонировать репозиторий
git clone https://github.com/username/Ysocial.git
cd Ysocial

# Открыть в браузере
# Просто откройте index.html в браузере (Live Server рекомендуется)
```

### 2. Структура запуска

```javascript
// init.js - инициализация приложения при загрузке
document.addEventListener('DOMContentLoaded', () => {
    // 1. Загрузить данные из localStorage
    StorageService.loadAllData();
    
    // 2. Инициализировать текущего пользователя (если залогинен)
    let currentUser = StorageService.getCurrentUser();
    
    // 3. Если нет пользователя, показать экран регистрации
    if (!currentUser) {
        UI.showAuthPage();
    } else {
        // 4. Показать главную ленту
        UI.showFeedPage();
        EventManager.setupAllListeners();
    }
});
```

### 3. Первый запуск

1. Открыть `index.html` в браузере
2. Создать аккаунт (заполнить форму регистрации)
3. Авторизироваться в аккаунт
4. Начать создавать посты и взаимодействовать с лентой

---

## 📚 Основные модули и их описание

### `models/User.js`
Определяет класс User с методами для создания, обновления и удаления пользователей. Содержит бизнес-логику для работы с профилем.

### `models/Post.js`
Класс Post для управления постами. Включает методы для добавления/удаления лайков, комментариев, управления видимостью.

### `services/StorageService.js`
Сервис для работы с LocalStorage. Сохраняет и загружает все данные приложения. Обеспечивает сохранность данных между сеансами.

### `services/ValidationService.js`
Сервис валидации. Проверяет корректность введенных данных перед сохранением. Выдает понятные сообщения об ошибках.

### `ui/Renderer.js`
Отвечает за отрисовку всех элементов интерфейса. Создает DOM-элементы на основе данных из моделей.

### `ui/EventManager.js`
Управляет всеми событиями приложения. Подписывает обработчики на клики, отправку форм, ввод текста и т.д.

### `utils/DateUtils.js`
Утилиты для работы с датами: форматирование, определение прошедшего времени ("5 минут назад").

### `utils/ArrayUtils.js`
Утилиты для работы с массивами: сортировка, фильтрация, поиск, группировка данных.

---

## 🔍 Примеры использования ключевых функций

### Создание нового поста

```javascript
// Получаем текущего пользователя
const currentUser = StorageService.getCurrentUser();

// Получаем данные из формы
const postContent = document.getElementById('postContent').value;
const images = document.getElementById('imageUpload').files;

// Валидируем содержимое
if (!ValidationService.validatePostContent(postContent)) {
    NotificationManager.showError('Пост не может быть пустым!');
    return;
}

// Создаем пост
const newPost = PostService.createPost(currentUser.id, postContent, images);

// Обновляем UI
Renderer.renderPost(newPost);

// Сохраняем в localStorage
StorageService.savePosts(PostService.getAllPosts());
```

### Поиск постов по хэштегу

```javascript
// Получаем все посты
const allPosts = StorageService.loadPosts();

// Ищем посты с конкретным хэштегом
const hashtag = '#javascript';
const filteredPosts = ArrayUtils.filterByTag(allPosts, hashtag);

// Сортируем по дате (новые первыми)
const sortedPosts = ArrayUtils.sortByDate(filteredPosts, 'DESC');

// Отрисовываем результаты
Renderer.renderPostsList(sortedPosts);
```

### Подписка на пользователя

```javascript
// Получаем текущего пользователя и целевого пользователя
const currentUser = StorageService.getCurrentUser();
const targetUser = UserService.getUserById(targetUserId);

// Проверяем, не подписаны ли уже
if (currentUser.followingList.includes(targetUserId)) {
    // Отписываемся
    UserService.unfollowUser(currentUser.id, targetUserId);
    NotificationManager.showInfo('Вы отписались');
} else {
    // Подписываемся
    UserService.followUser(currentUser.id, targetUserId);
    NotificationManager.showInfo('Вы подписались на пользователя');
}

// Сохраняем изменения
StorageService.saveUsers(UserService.getAllUsers());
```

---

## 🚀 Расширение функционала

### Возможные улучшения:

1. **Backend интеграция** — подключить настоящий сервер (Node.js + Express)
2. **Аутентификация** — JWT токены, OAuth
3. **Загрузка файлов** — на облачные хранилища (AWS S3, Cloudinary)
4. **Уведомления** — WebSocket для real-time уведомлений
5. **Сообщения** — приватные чаты между пользователями
6. **PWA** — прогрессивное веб-приложение для оффлайн-режима
7. **Видео** — поддержка видеопостов
8. **Истории** — как в Instagram (исчезающие истории)
9. **Stories/Reels** — коротких видеоклипов
10. **Analytics** — аналитика постов и взаимодействий

---

## 📝 Комментирование кода

Все ключевые функции содержат JSDoc комментарии:

```javascript
/**
 * Фильтрует массив постов по хэштегу
 * @param {Array<Post>} posts - Массив постов для фильтрации
 * @param {string} tag - Хэштег для поиска (например: '#javascript')
 * @returns {Array<Post>} Отфильтрованный массив постов
 * @example
 * const filtered = filterByTag(allPosts, '#javascript');
 */
function filterByTag(posts, tag) {
    return posts.filter(post => post.tags.includes(tag));
}
```

---

## 🧪 Тестирование

### Тестовые сценарии:

1. **Регистрация пользователя**
   - ✓ Заполнить форму корректными данными
   - ✓ Проверить, что пользователь создан
   - ✓ Проверить, что данные сохранены в localStorage

2. **Создание поста**
   - ✓ Написать текст и нажать опубликовать
   - ✓ Проверить, что пост появился в ленте
   - ✓ Проверить, что пост сохранен в localStorage

3. **Лайк поста**
   - ✓ Нажать на кнопку лайка
   - ✓ Проверить, что счетчик увеличился
   - ✓ Нажать еще раз, проверить удаление лайка

4. **Поиск пользователей**
   - ✓ Ввести имя пользователя
   - ✓ Проверить, что результаты отфильтрованы корректно
   - ✓ Проверить, что поиск работает с частичным совпадением

5. **Адаптивность**
   - ✓ Открыть на мобильном устройстве (или в DevTools)
   - ✓ Проверить, что интерфейс выглядит хорошо на маленьких экранах
   - ✓ Проверить, что все кнопки кликабельны

---

## 🛠️ Стек технологий

| Технология | Версия | Назначение |
|-----------|--------|-----------|
| JavaScript | ES6+ | Язык программирования |
| HTML5 | — | Структура страницы |
| CSS3 | — | Стили и оформление |
| LocalStorage | — | Сохранение данных |
| DOM API | — | Работа с элементами |
| Event API | — | Обработка событий |
| Fetch API | — | HTTP запросы (будущее) |

---

## 📊 Статистика проекта

- **Количество модулей:** 15+
- **Строк кода:** 3000+ (без комментариев)
- **Функции:** 100+
- **CSS правила:** 200+
- **Поддерживаемые браузеры:** 4+

---

## 📖 Лучшие практики

### Структура кода:
```javascript
// ❌ ПЛОХО - код в одном файле
// ❌ ПЛОХО - глобальные переменные
// ❌ ПЛОХО - отсутствие комментариев

// ✅ ХОРОШО - модульная структура
// ✅ ХОРОШО - разделение ответственности
// ✅ ХОРОШО - подробные комментарии
```

### Именование:
```javascript
// ❌ ПЛОХО
let d = new Date();
function p(x) { return x * 2; }

// ✅ ХОРОШО
let currentDate = new Date();
function doubleValue(value) { return value * 2; }
```

### Обработка ошибок:
```javascript
// ❌ ПЛОХО - нет обработки
function getUserData(id) {
    return users[id];
}

// ✅ ХОРОШО - с обработкой
function getUserData(id) {
    const user = users.find(u => u.id === id);
    if (!user) {
        throw new Error(`Пользователь с ID ${id} не найден`);
    }
    return user;
}
```

---

## 🤝 Разработка

### Git workflow:

```bash
# Создать ветку для новой фичи
git checkout -b feature/new-feature

# Внести изменения и закоммитить
git add .
git commit -m "Add new feature: description"

# Запушить ветку
git push origin feature/new-feature

# Создать Pull Request
```

---

## 📄 Лицензия

Этот проект создан в образовательных целях.

---

## 👨‍💻 Информация об авторе

**Разработчик:** Попов Артем  
**Группа:** 02.25.ИСИП.ОФ.11  
**Дата создания:** Январь 2025  

---

## 📞 Контакты

- Email: artemoff256@gmail.com
- GitHub: github.com/waksik000

---

