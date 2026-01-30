// Отрисовать поста
const renderPost = (post, currentUser, allUsers) => {
    const author = getUserById(post.userId, allUsers);
    if (!author) return null;

    const isLiked = isLikedBy(post, currentUser.id);
    const timeAgo = formatTimeAgo(post.createdAt);

    const postEl = document.createElement('article');
    postEl.className = 'post';
    postEl.dataset.postId = post.id;

    const postContent = `
        <div class="post-header">
            <div class="post-author">
                <img src="${escapeHTML(author.avatarUrl)}" alt="${escapeHTML(author.fullName)}" class="post-avatar">
                <div class="post-author-info">
                    <h4 class="post-author-name">${escapeHTML(author.fullName)}</h4>
                    <p class="post-author-username">@${escapeHTML(author.username)}</p>
                </div>
                <span class="post-time">${timeAgo}</span>
            </div>
            ${post.userId === currentUser.id ? `
                <div class="post-menu">
                    <button class="post-menu-btn" data-post-id="${post.id}">⋮</button>
                </div>
            ` : ''}
        </div>

        <div class="post-content">
            <p class="post-text">${replaceLineBreaks(escapeHTML(post.content))}</p>
            ${post.images.length > 0 ? `
                <div class="post-images">
                    ${post.images.map(img => `
                        <img src="${escapeHTML(img)}" alt="Изображение поста" class="post-image">
                    `).join('')}
                </div>
            ` : ''}
        </div>

        <div class="post-stats">
            <span class="post-stat">❤️ ${post.likes}</span>
            <span class="post-stat">💬 ${post.comments}</span>
            <span class="post-stat">🔄 ${post.reposts}</span>
        </div>

        <div class="post-actions">
            <button class="post-action-btn ${isLiked ? 'active' : ''}" data-action="like" data-post-id="${post.id}">
                ${isLiked ? '❤️' : '🤍'} Нравится
            </button>
            <button class="post-action-btn" data-action="comment" data-post-id="${post.id}">
                💬 Комментировать
            </button>
            <button class="post-action-btn" data-action="share" data-post-id="${post.id}">
                🔄 Поделиться
            </button>
        </div>
    `;

    postEl.innerHTML = postContent;
    return postEl;
};

// Отрисовать список постов
const renderPostsList = (posts, currentUser, allUsers, containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    if (posts.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Нет постов</p></div>';
        return;
    }

    posts.forEach(post => {
        const postEl = renderPost(post, currentUser, allUsers);
        if (postEl) container.appendChild(postEl);
    });
};

// Отрисовать профиль пользователя
const renderUserProfile = (user, currentUser, allUsers) => {
    const container = document.getElementById('currentUserInfo');
    if (!container) return;

    const isOwnProfile = user.id === currentUser.id;
    const isFollowing = !isOwnProfile && isFollowing(currentUser, user.id);

    container.innerHTML = `
        <img src="${escapeHTML(user.avatarUrl)}" alt="${escapeHTML(user.fullName)}" class="avatar-large">
        <h3 id="userFullName">${escapeHTML(user.fullName)}</h3>
        <p id="userUsername">@${escapeHTML(user.username)}</p>
        <p id="userBio" class="user-bio">${escapeHTML(user.bio)}</p>
        
        <div class="user-stats">
            <div class="stat">
                <span class="stat-number" id="followersCount">${user.followers}</span>
                <span class="stat-label">Подписчики</span>
            </div>
            <div class="stat">
                <span class="stat-number" id="followingCount">${user.following}</span>
                <span class="stat-label">Подписки</span>
            </div>
        </div>
        
        ${isOwnProfile ? `
            <button class="edit-profile-btn" id="editProfileBtn">✏️ Редактировать профиль</button>
        ` : `
            <button class="follow-btn ${isFollowing ? 'unfollow' : ''}" data-user-id="${user.id}">
                ${isFollowing ? 'Отписаться' : 'Подписаться'}
            </button>
        `}
    `;
};

// Отрисовать комментарий
const renderComment = (comment, currentUser, allUsers) => {
    const author = getUserById(comment.userId, allUsers);
    if (!author) return null;

    const isLiked = isCommentLikedBy(comment, currentUser.id);
    const timeAgo = formatTimeAgo(comment.createdAt);

    const commentEl = document.createElement('div');
    commentEl.className = 'comment';
    commentEl.dataset.commentId = comment.id;

    commentEl.innerHTML = `
        <div class="comment-header">
            <img src="${escapeHTML(author.avatarUrl)}" alt="${escapeHTML(author.fullName)}" class="comment-avatar">
            <div class="comment-info">
                <div class="comment-author-name">${escapeHTML(author.fullName)}</div>
                <div class="comment-author-username">@${escapeHTML(author.username)}</div>
            </div>
            <span class="comment-time">${timeAgo}</span>
        </div>

        <div class="comment-content">
            <p>${replaceLineBreaks(escapeHTML(comment.content))}</p>
        </div>

        <div class="comment-actions">
            <button class="comment-action-btn ${isLiked ? 'active' : ''}" data-action="like" data-comment-id="${comment.id}">
                ${isLiked ? '❤️' : '🤍'} ${comment.likes}
            </button>
            ${comment.userId === currentUser.id ? `
                <button class="comment-action-btn" data-action="delete" data-comment-id="${comment.id}">
                    🗑️ Удалить
                </button>
            ` : ''}
        </div>
    `;

    return commentEl;
};

// Отрисовать список комментариев
const renderCommentsList = (comments, currentUser, allUsers, containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    if (comments.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Комментариев нет</p></div>';
        return;
    }

    comments.forEach(comment => {
        const commentEl = renderComment(comment, currentUser, allUsers);
        if (commentEl) container.appendChild(commentEl);
    });
};

// Отрисовать рекомендации (подписки)
const renderRecommendations = (currentUser, allUsers) => {
    const container = document.getElementById('recommendationsList');
    if (!container) return;

    const nonFollowing = allUsers.filter(user => 
        user.id !== currentUser.id && 
        !currentUser.followingList.includes(user.id)
    );

    const recommendations = getFirst(nonFollowing, 5);

    container.innerHTML = '';

    if (recommendations.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Нет рекомендаций</p></div>';
        return;
    }

    recommendations.forEach(user => {
        const recEl = document.createElement('div');
        recEl.className = 'recommendation-card';

        recEl.innerHTML = `
            <div class="rec-header">
                <img src="${escapeHTML(user.avatarUrl)}" alt="${escapeHTML(user.fullName)}" class="rec-avatar">
                <div class="rec-info">
                    <h4 class="rec-name">${escapeHTML(user.fullName)}</h4>
                    <p class="rec-username">@${escapeHTML(user.username)}</p>
                </div>
            </div>
            <button class="btn btn-sm btn-primary follow-btn" data-user-id="${user.id}">
                Подписаться
            </button>
        `;

        container.appendChild(recEl);
    });
};

// Отрисовать тренды (популярные хэштеги)
const renderTrends = (allPosts) => {
    const container = document.getElementById('trendsList');
    if (!container) return;

    const allTags = [];
    allPosts.forEach(post => {
        allTags.push(...post.tags);
    });

    const tagCounts = {};
    allTags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });

    const trends = Object.entries(tagCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    container.innerHTML = '';

    if (trends.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Нет трендов</p></div>';
        return;
    }

    trends.forEach(([tag, count]) => {
        const trendEl = document.createElement('div');
        trendEl.className = 'trend-card';

        trendEl.innerHTML = `
            <div class="trend-tag">${escapeHTML(tag)}</div>
            <div class="trend-count">${formatNumber(count)} постов</div>
        `;

        container.appendChild(trendEl);
    });
};

// Отрисовать форму создания поста
const renderPostForm = (currentUser) => {
    const container = document.querySelector('.post-creator');
    if (!container) return;

    container.innerHTML = `
        <img src="${escapeHTML(currentUser.avatarUrl)}" alt="Ваш аватар" class="avatar" id="userAvatar">
        <form id="postForm" class="post-form">
            <textarea id="postContent" class="post-textarea" 
                      placeholder="Поделись своей мыслью..." 
                      maxlength="${MAX_LENGTHS.POST_CONTENT}"></textarea>
            
            <div class="post-form-actions">
                <div class="post-form-left">
                    <input type="file" id="imageUpload" class="image-upload" accept="image/*" hidden>
                    <button type="button" class="form-btn" id="imageBtn" aria-label="Добавить изображение">
                        🖼️
                    </button>
                    <button type="button" class="form-btn" id="emojiBtn" aria-label="Добавить эмодзи">
                        😊
                    </button>
                </div>
                <button type="submit" class="submit-btn" id="submitPostBtn">
                    Опубликовать
                </button>
            </div>
        </form>
    `;
};

// Отрисовать форму авторизации
const renderAuthForm = () => {
    const container = document.getElementById('authContainer');
    if (!container) return;

    container.innerHTML = `
        <div class="auth-tabs">
            <button class="auth-tab active" data-tab="login">Вход</button>
            <button class="auth-tab" data-tab="register">Регистрация</button>
        </div>

        <form id="authForm" class="auth-form">
            <div id="loginTab" class="auth-tab-content active">
                <input type="text" class="form-input" id="loginUsername" placeholder="Username или Email" required>
                <input type="password" class="form-input" id="loginPassword" placeholder="Пароль" required>
                <button type="submit" class="btn btn-primary btn-block">Войти</button>
            </div>

            <div id="registerTab" class="auth-tab-content">
                <input type="text" class="form-input" id="regUsername" placeholder="Username" required>
                <input type="email" class="form-input" id="regEmail" placeholder="Email" required>
                <input type="text" class="form-input" id="regFullName" placeholder="Полное имя" required>
                <input type="password" class="form-input" id="regPassword" placeholder="Пароль" required>
                <button type="submit" class="btn btn-primary btn-block">Зарегистрироваться</button>
            </div>
        </form>
    `;
};

// Обновить счетчик уведомлений
const updateNotificationCount = (allNotifications, currentUser) => {
    const unreadCount = allNotifications.filter(n => !n.isRead && n.userId === currentUser.id).length;
    updateNotificationBadge(unreadCount);
};

// Отрисовать лоадер
const showLoadingState = (containerId) => {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '<div class="loader"><div class="spinner"></div></div>';
    }
};

// Отрисовать пустое состояние
const showEmptyState = (containerId, message = 'Нет данных') => {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `<div class="empty-state"><p>${escapeHTML(message)}</p></div>`;
    }
};
