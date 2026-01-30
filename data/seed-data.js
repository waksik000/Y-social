// Тестовые данные для разработки
const initializeSeedData = () => {
    // Проверяем, есть ли уже данные
    if (localStorage.getItem(STORAGE_KEYS.USERS)) {
        return;
    }

    // Создаем тестовых пользователей
    const user1 = createUser('john_doe', 'john@example.com', 'John Doe', 'password123');
    const user2 = createUser('jane_smith', 'jane@example.com', 'Jane Smith', 'password123');
    const user3 = createUser('alex_johnson', 'alex@example.com', 'Alex Johnson', 'password123');

    // Обновляем профили
    user1.bio = 'Разработчик и кофейный фанатик ☕';
    user1.avatarUrl = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%234ECDC4" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3EJD%3C/text%3E%3C/svg%3E';

    user2.bio = 'Дизайнер интерфейсов, люблю творчество';
    user2.avatarUrl = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23FF6B6B" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3EJS%3C/text%3E%3C/svg%3E';

    user3.bio = 'Продукт менеджер, изучаю новые технологии';
    user3.avatarUrl = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%2345B7D1" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="80" fill="white" text-anchor="middle" dy=".3em"%3EAJ%3C/text%3E%3C/svg%3E';

    // Создаем связи между пользователями
    const followResult1 = followUser(user1, user2);
    if (followResult1) {
        Object.assign(user1, followResult1.updatedCurrent);
        Object.assign(user2, followResult1.updatedTarget);
    }

    const followResult2 = followUser(user1, user3);
    if (followResult2) {
        Object.assign(user1, followResult2.updatedCurrent);
        Object.assign(user3, followResult2.updatedTarget);
    }

    const followResult3 = followUser(user2, user3);
    if (followResult3) {
        Object.assign(user2, followResult3.updatedCurrent);
        Object.assign(user3, followResult3.updatedTarget);
    }

    // Сохраняем пользователей
    const users = [user1, user2, user3];
    saveUsers(users);

    // Создаем тестовые посты
    const post1 = createPost(user1.id, 'Привет всем! 👋 Только что создал YSocial - фантастическую социальную сеть! #javascript #webdev');
    const post2 = createPost(user2.id, 'Вчера закончил новый дизайн. Надеюсь вам понравится 🎨 #design #ux');
    const post3 = createPost(user3.id, 'Интересный день на работе. Обсуждали новые фичи для продукта 💡 #productmanagement');
    const post4 = createPost(user1.id, 'Кофе и код - идеальная комбинация ☕💻');
    const post5 = createPost(user2.id, 'Делюсь советом: всегда слушайте отзывы пользователей! 👂 #advice #design');

    // Добавляем лайки
    const post1Updated = likePost(post1, user2.id);
    const post1Updated2 = likePost(post1Updated, user3.id);

    const post2Updated = likePost(post2, user1.id);
    const post2Updated2 = likePost(post2Updated, user3.id);

    const posts = [post1Updated2, post2Updated2, post3, post4, post5];
    savePosts(posts);

    // Создаем тестовые комментарии
    const comment1 = createComment(post1.id, user2.id, 'Отличный проект! Буду следить за его развитием 🚀');
    const comment2 = createComment(post1.id, user3.id, 'Согласен! Это выглядит очень перспективно');
    const comment3 = createComment(post2.id, user1.id, 'Красивый дизайн! 😍');

    const comments = [comment1, comment2, comment3];
    saveComments(comments);

    // Устанавливаем первого пользователя как текущего для разработки
    setCurrentUser(user1);

    console.log('Тестовые данные инициализированы успешно!');
};
