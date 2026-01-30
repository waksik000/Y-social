// Функция для генерации уникального ID поста
const generatePostId = () => {
    return `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Создать новый пост
const createPost = (userId, content, images = []) => {
    const newPost = {
        id: generatePostId(),
        userId: userId,
        content: content,
        images: images,
        tags: extractTags(content),
        mentions: extractMentions(content),
        likes: 0,
        likedBy: [],
        comments: 0,
        commentList: [],
        reposts: 0,
        visibility: POST_VISIBILITY.PUBLIC,
        status: POST_STATUS.PUBLISHED,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    return newPost;
};

// Обновить пост
const updatePost = (post, newContent, newImages = []) => {
    return {
        ...post,
        content: newContent,
        images: newImages,
        tags: extractTags(newContent),
        mentions: extractMentions(newContent),
        updatedAt: new Date().toISOString()
    };
};

// Удалить пост (пометить как удаленный)
const deletePost = (post) => {
    return {
        ...post,
        status: POST_STATUS.DELETED,
        content: '[Пост удален]',
        updatedAt: new Date().toISOString()
    };
};

// Лайкнуть пост
const likePost = (post, userId) => {
    if (post.likedBy.includes(userId)) {
        return null;
    }

    return {
        ...post,
        likes: post.likes + 1,
        likedBy: [...post.likedBy, userId],
        updatedAt: new Date().toISOString()
    };
};

// Убрать лайк с поста
const unlikePost = (post, userId) => {
    if (!post.likedBy.includes(userId)) {
        return null;
    }

    return {
        ...post,
        likes: post.likes - 1,
        likedBy: post.likedBy.filter(id => id !== userId),
        updatedAt: new Date().toISOString()
    };
};

// Проверить, лайкнул ли пользователь пост
const isLikedBy = (post, userId) => {
    return post.likedBy.includes(userId);
};

// Получить посты пользователя
const getUserPosts = (userId, allPosts) => {
    return allPosts.filter(post => post.userId === userId && post.status === POST_STATUS.PUBLISHED);
};

// Получить пост по ID
const getPostById = (postId, allPosts) => {
    return allPosts.find(post => post.id === postId) || null;
};

// Фильтр по видимости (только для ленты)
const getVisiblePosts = (post, currentUser, allUsers) => {
    if (post.visibility === POST_VISIBILITY.PUBLIC) {
        return true;
    }

    if (post.visibility === POST_VISIBILITY.PRIVATE && post.userId === currentUser.id) {
        return true;
    }

    if (post.visibility === POST_VISIBILITY.FRIENDS) {
        return currentUser.followingList.includes(post.userId) || post.userId === currentUser.id;
    }

    return false;
};

// Получить ленту для пользователя (посты людей на которых подписан)
const getFeed = (userId, allPosts, allUsers, currentUser) => {
    return allPosts.filter(post => {
        const isOwnPost = post.userId === userId;
        const isFromFollowing = currentUser.followingList.includes(post.userId);
        
        if (!isOwnPost && !isFromFollowing) {
            return false;
        }

        return getVisiblePosts(post, currentUser, allUsers) && post.status === POST_STATUS.PUBLISHED;
    });
};

// Добавить комментарий к посту
const addComment = (post, commentId) => {
    return {
        ...post,
        comments: post.comments + 1,
        commentList: [...post.commentList, commentId],
        updatedAt: new Date().toISOString()
    };
};

// Удалить комментарий из поста
const deleteComment = (post, commentId) => {
    if (!post.commentList.includes(commentId)) {
        return null;
    }

    return {
        ...post,
        comments: Math.max(0, post.comments - 1),
        commentList: post.commentList.filter(id => id !== commentId),
        updatedAt: new Date().toISOString()
    };
};

// Извлечь хэштеги из контента
const extractTags = (content) => {
    const tagRegex = /#\w+/g;
    const matches = content.match(tagRegex);
    return matches ? matches.map(tag => tag.toLowerCase()) : [];
};

// Извлечь упоминания из контента
const extractMentions = (content) => {
    const mentionRegex = /@\w+/g;
    const matches = content.match(mentionRegex);
    return matches ? matches.map(mention => mention.substring(1).toLowerCase()) : [];
};

// Валидация поста
const isValidPost = (post) => {
    return post &&
           post.id &&
           post.userId &&
           post.content &&
           post.content.trim().length > 0 &&
           post.content.length <= MAX_LENGTHS.POST_CONTENT;
};

// Поиск постов по хэштегу
const searchPostsByTag = (tag, allPosts) => {
    const tagLower = tag.toLowerCase();
    return allPosts.filter(post => post.tags.includes(tagLower));
};

// Поиск постов по ключевому слову
const searchPostsByKeyword = (keyword, allPosts) => {
    const searchTerm = keyword.toLowerCase();
    return allPosts.filter(post => 
        post.content.toLowerCase().includes(searchTerm)
    );
};
