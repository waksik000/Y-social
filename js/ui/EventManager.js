// Инициализировать все слушатели событий
const initializeAllEventListeners = (appState) => {
    setupPostFormListener(appState);
    setupPostActionsListeners(appState);
    setupAuthTabsListener();
    setupAuthFormListener(appState);
    setupNavigationListener(appState);
    setupSearchListener(appState);
    setupProfileEditListener(appState);
    setupLogoutListener();
    setupCommentListener(appState);
};

// Слушатель формы создания поста
const setupPostFormListener = (appState) => {
    const form = document.getElementById('postForm');
    const imageBtn = document.getElementById('imageBtn');
    const imageUpload = document.getElementById('imageUpload');

    if (!form) return;

    imageBtn?.addEventListener('click', () => {
        imageUpload?.click();
    });

    imageUpload?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const validation = validateImage(file);
            if (!validation.valid) {
                showError(validation.error);
                imageUpload.value = '';
            }
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const content = document.getElementById('postContent')?.value || '';
        const validation = validatePost(content);

        if (!validation.valid) {
            showError(validation.error);
            return;
        }

        const newPost = createPost(appState.currentUser.id, content, []);
        appState.posts.push(newPost);
        savePosts(appState.posts);

        showSuccess(MESSAGES.SUCCESS.POST_CREATED);
        form.reset();

        renderPostsList(getFeed(appState.currentUser.id, appState.posts, appState.users, appState.currentUser), appState.currentUser, appState.users, 'postsContainer');
    });
};

// Слушатели действий постов (лайки, комментарии)
const setupPostActionsListeners = (appState) => {
    document.addEventListener('click', (e) => {
        const postActionBtn = e.target.closest('.post-action-btn');
        if (!postActionBtn) return;

        const action = postActionBtn.dataset.action;
        const postId = postActionBtn.dataset.postId;

        const post = getPostById(postId, appState.posts);
        if (!post) return;

        if (action === 'like') {
            if (isLikedBy(post, appState.currentUser.id)) {
                const updated = unlikePost(post, appState.currentUser.id);
                const index = appState.posts.findIndex(p => p.id === postId);
                if (index !== -1 && updated) appState.posts[index] = updated;
                showSuccess('Лайк удален');
            } else {
                const updated = likePost(post, appState.currentUser.id);
                const index = appState.posts.findIndex(p => p.id === postId);
                if (index !== -1 && updated) appState.posts[index] = updated;
                showSuccess('Лайк добавлен');
            }
            savePosts(appState.posts);
            renderPostsList(getFeed(appState.currentUser.id, appState.posts, appState.users, appState.currentUser), appState.currentUser, appState.users, 'postsContainer');
        }
    });
};

// Слушатель табов авторизации
const setupAuthTabsListener = () => {
    const tabs = document.querySelectorAll('.auth-tab');
    const tabContents = document.querySelectorAll('.auth-tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;

            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const content = document.getElementById(`${tabName}Tab`);
            if (content) content.classList.add('active');
        });
    });
};

// Слушатель формы авторизации
const setupAuthFormListener = (appState) => {
    const form = document.getElementById('authForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const activeTab = document.querySelector('.auth-tab.active').dataset.tab;

        if (activeTab === 'login') {
            const username = document.getElementById('loginUsername')?.value || '';
            const password = document.getElementById('loginPassword')?.value || '';

            const user = appState.users.find(u => 
                (u.username === username || u.email === username) && u.password === password
            );

            if (user) {
                setCurrentUser(user);
                appState.currentUser = user;
                showSuccess('Вы вошли в систему');
                renderMainPage(appState);
                document.getElementById('authModal').style.display = 'none';
            } else {
                showError('Неверный username или пароль');
            }
        } else {
            const username = document.getElementById('regUsername')?.value || '';
            const email = document.getElementById('regEmail')?.value || '';
            const fullName = document.getElementById('regFullName')?.value || '';
            const password = document.getElementById('regPassword')?.value || '';

            const validation = validateRegistration(username, email, fullName, password, appState.users);

            if (!validation.valid) {
                showError(validation.errors.join('\n'));
                return;
            }

            const newUser = createUser(username, email, fullName, password);
            appState.users.push(newUser);
            saveUsers(appState.users);
            setCurrentUser(newUser);
            appState.currentUser = newUser;

            showSuccess(MESSAGES.SUCCESS.USER_CREATED);
            renderMainPage(appState);
            document.getElementById('authModal').style.display = 'none';
        }
    });
};

// Слушатель навигации
const setupNavigationListener = (appState) => {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const page = link.dataset.page;
            handleNavigation(page, appState);
        });
    });
};

// Слушатель поиска
const setupSearchListener = (appState) => {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    searchInput.addEventListener('input', debounce((e) => {
        const query = e.target.value.trim();
        if (!query) return;

        const results = searchUsers(query, appState.users);
        displaySearchResults(results, appState);
    }, 300));
};

// Слушатель редактирования профиля
const setupProfileEditListener = (appState) => {
    const editBtn = document.getElementById('editProfileBtn');
    if (!editBtn) return;

    editBtn.addEventListener('click', () => {
        showProfileEditModal(appState);
    });
};

// Слушатель выхода
const setupLogoutListener = () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (!logoutBtn) return;

    logoutBtn.addEventListener('click', () => {
        showConfirm(
            'Выход',
            'Вы уверены, что хотите выйти?',
            () => {
                logout();
                location.reload();
            }
        );
    });
};

// Слушатель комментариев
const setupCommentListener = (appState) => {
    document.addEventListener('click', (e) => {
        const commentBtn = e.target.closest('[data-action="comment"]');
        if (!commentBtn) return;

        const postId = commentBtn.dataset.postId;
        showCommentModal(postId, appState);
    });
};

// Обработчик навигации
const handleNavigation = (page, appState) => {
    const container = document.querySelector('main.main-feed');
    if (!container) return;

    if (page === 'feed') {
        const feed = getFeed(appState.currentUser.id, appState.posts, appState.users, appState.currentUser);
        renderPostsList(feed, appState.currentUser, appState.users, 'postsContainer');
    } else if (page === 'profile') {
        renderUserProfile(appState.currentUser, appState.currentUser, appState.users);
    } else if (page === 'explore') {
        const allPosts = sortByDate(appState.posts);
        renderPostsList(allPosts, appState.currentUser, appState.users, 'postsContainer');
    } else if (page === 'messages') {
        showEmptyState('postsContainer', 'Сообщения (скоро)');
    } else if (page === 'settings') {
        showEmptyState('postsContainer', 'Настройки (скоро)');
    }
};

// Отобразить результаты поиска
const displaySearchResults = (results, appState) => {
    const container = document.querySelector('main.main-feed');
    if (!container) return;

    container.innerHTML = '<div class="search-results"></div>';
    const resultsContainer = container.querySelector('.search-results');

    if (results.length === 0) {
        resultsContainer.innerHTML = '<p>Пользователи не найдены</p>';
        return;
    }

    results.forEach(user => {
        const resultEl = document.createElement('div');
        resultEl.className = 'search-result';
        resultEl.innerHTML = `
            <img src="${escapeHTML(user.avatarUrl)}" alt="${escapeHTML(user.fullName)}" class="result-avatar">
            <div class="result-info">
                <h4>${escapeHTML(user.fullName)}</h4>
                <p>@${escapeHTML(user.username)}</p>
            </div>
            <button class="btn btn-sm btn-primary follow-btn" data-user-id="${user.id}">
                ${isFollowing(appState.currentUser, user.id) ? 'Подписан' : 'Подписаться'}
            </button>
        `;
        resultsContainer.appendChild(resultEl);
    });
};

// Модалка редактирования профиля
const showProfileEditModal = (appState) => {
    const user = appState.currentUser;

    showPrompt(
        'Редактировать профиль',
        'Новая биография',
        (newBio) => {
            const updated = updateUserProfile(user, { bio: newBio });
            appState.currentUser = updated;
            const index = appState.users.findIndex(u => u.id === user.id);
            if (index !== -1) appState.users[index] = updated;

            saveUsers(appState.users);
            setCurrentUser(updated);
            showSuccess(MESSAGES.SUCCESS.PROFILE_UPDATED);
            renderUserProfile(updated, updated, appState.users);
        }
    );
};

// Модалка комментария
const showCommentModal = (postId, appState) => {
    showPrompt(
        'Добавить комментарий',
        'Напишите комментарий...',
        (commentText) => {
            const validation = validateComment(commentText);
            if (!validation.valid) {
                showError(validation.error);
                return;
            }

            const newComment = createComment(postId, appState.currentUser.id, commentText);
            appState.comments.push(newComment);
            saveComments(appState.comments);

            const post = getPostById(postId, appState.posts);
            if (post) {
                const updated = addComment(post, newComment.id);
                const index = appState.posts.findIndex(p => p.id === postId);
                if (index !== -1) appState.posts[index] = updated;
                savePosts(appState.posts);
            }

            showSuccess('Комментарий добавлен');
        }
    );
};

// Отобразить главную страницу
const renderMainPage = (appState) => {
    renderPostForm(appState.currentUser);
    renderUserProfile(appState.currentUser, appState.currentUser, appState.users);
    renderRecommendations(appState.currentUser, appState.users);
    renderTrends(appState.posts);
    
    const feed = getFeed(appState.currentUser.id, appState.posts, appState.users, appState.currentUser);
    renderPostsList(feed, appState.currentUser, appState.users, 'postsContainer');
};
