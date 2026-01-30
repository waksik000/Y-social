// Функция для генерации уникального ID комментария
const generateCommentId = () => {
    return `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Создать новый комментарий
const createComment = (postId, userId, content) => {
    const newComment = {
        id: generateCommentId(),
        postId: postId,
        userId: userId,
        content: content,
        likes: 0,
        likedBy: [],
        replies: [],
        isEdited: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    return newComment;
};

// Обновить комментарий
const updateComment = (comment, newContent) => {
    return {
        ...comment,
        content: newContent,
        isEdited: true,
        updatedAt: new Date().toISOString()
    };
};

// Удалить комментарий (пометить как удаленный)
const deleteComment = (comment) => {
    return {
        ...comment,
        content: '[Комментарий удален]',
        updatedAt: new Date().toISOString()
    };
};

// Лайкнуть комментарий
const likeComment = (comment, userId) => {
    if (comment.likedBy.includes(userId)) {
        return null;
    }

    return {
        ...comment,
        likes: comment.likes + 1,
        likedBy: [...comment.likedBy, userId],
        updatedAt: new Date().toISOString()
    };
};

// Убрать лайк с комментария
const unlikeComment = (comment, userId) => {
    if (!comment.likedBy.includes(userId)) {
        return null;
    }

    return {
        ...comment,
        likes: comment.likes - 1,
        likedBy: comment.likedBy.filter(id => id !== userId),
        updatedAt: new Date().toISOString()
    };
};

// Проверить лайк комментария
const isCommentLikedBy = (comment, userId) => {
    return comment.likedBy.includes(userId);
};

// Получить комментарии поста
const getPostComments = (postId, allComments) => {
    return allComments.filter(comment => comment.postId === postId);
};

// Получить комментарий по ID
const getCommentById = (commentId, allComments) => {
    return allComments.find(comment => comment.id === commentId) || null;
};

// Добавить ответ на комментарий
const addReply = (comment, replyId) => {
    return {
        ...comment,
        replies: [...comment.replies, replyId],
        updatedAt: new Date().toISOString()
    };
};

// Удалить ответ из комментария
const removeReply = (comment, replyId) => {
    return {
        ...comment,
        replies: comment.replies.filter(id => id !== replyId),
        updatedAt: new Date().toISOString()
    };
};

// Валидация комментария
const isValidComment = (comment) => {
    return comment &&
           comment.id &&
           comment.postId &&
           comment.userId &&
           comment.content &&
           comment.content.trim().length > 0 &&
           comment.content.length <= MAX_LENGTHS.COMMENT_CONTENT;
};

// Получить все ответы на комментарий
const getCommentReplies = (comment, allComments) => {
    return comment.replies
        .map(replyId => getCommentById(replyId, allComments))
        .filter(reply => reply !== null);
};
