// Валидировать email
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= MAX_LENGTHS.EMAIL;
};

// Валидировать username
const validateUsername = (username) => {
    if (!username || username.trim() === '') return false;
    if (username.length < 3 || username.length > MAX_LENGTHS.USERNAME) return false;
    
    const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
    return usernameRegex.test(username);
};

// Валидировать пароль
const validatePassword = (password) => {
    if (!password || password.trim() === '') return false;
    return password.length >= 6 && password.length <= MAX_LENGTHS.PASSWORD;
};

// Валидировать полное имя
const validateFullName = (fullName) => {
    if (!fullName || fullName.trim() === '') return false;
    return fullName.length <= MAX_LENGTHS.FULL_NAME && fullName.length >= 2;
};

// Валидировать пост
const validatePost = (content) => {
    if (!content || content.trim() === '') {
        return { valid: false, error: MESSAGES.ERROR.EMPTY_POST };
    }

    if (content.length > MAX_LENGTHS.POST_CONTENT) {
        return { valid: false, error: `Пост не может быть больше ${MAX_LENGTHS.POST_CONTENT} символов` };
    }

    return { valid: true, error: null };
};

// Валидировать комментарий
const validateComment = (content) => {
    if (!content || content.trim() === '') {
        return { valid: false, error: 'Комментарий не может быть пустым' };
    }

    if (content.length > MAX_LENGTHS.COMMENT_CONTENT) {
        return { valid: false, error: `Комментарий не может быть больше ${MAX_LENGTHS.COMMENT_CONTENT} символов` };
    }

    return { valid: true, error: null };
};

// Валидировать биографию
const validateBio = (bio) => {
    return !bio || bio.length <= MAX_LENGTHS.BIO;
};

// Валидировать регистрацию
const validateRegistration = (username, email, fullName, password, allUsers) => {
    const errors = [];

    if (!validateUsername(username)) {
        errors.push('Username должен быть от 3 до 30 символов, только буквы, цифры и _');
    }

    if (checkUsernameExists(username, allUsers)) {
        errors.push(MESSAGES.ERROR.USERNAME_EXISTS);
    }

    if (!validateEmail(email)) {
        errors.push(MESSAGES.ERROR.INVALID_EMAIL);
    }

    if (checkEmailExists(email, allUsers)) {
        errors.push('Email уже зарегистрирован');
    }

    if (!validateFullName(fullName)) {
        errors.push('Имя должно быть от 2 до 100 символов');
    }

    if (!validatePassword(password)) {
        errors.push('Пароль должен быть от 6 до 50 символов');
    }

    return {
        valid: errors.length === 0,
        errors: errors
    };
};

// Валидировать вход
const validateLogin = (username, password) => {
    const errors = [];

    if (!username || username.trim() === '') {
        errors.push('Введите username или email');
    }

    if (!password || password.trim() === '') {
        errors.push('Введите пароль');
    }

    return {
        valid: errors.length === 0,
        errors: errors
    };
};

// Валидировать редактирование профиля
const validateProfileUpdate = (fullName, bio) => {
    const errors = [];

    if (fullName && !validateFullName(fullName)) {
        errors.push('Имя должно быть от 2 до 100 символов');
    }

    if (bio && !validateBio(bio)) {
        errors.push(`Биография не может быть больше ${MAX_LENGTHS.BIO} символов`);
    }

    return {
        valid: errors.length === 0,
        errors: errors
    };
};

// Валидировать изображение
const validateImage = (file) => {
    if (!file) {
        return { valid: false, error: 'Файл не выбран' };
    }

    const allowedFormats = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    
    if (!allowedFormats.includes(file.type)) {
        return { valid: false, error: 'Допустимые форматы: JPG, PNG, GIF, WebP' };
    }

    const maxSizeBytes = MAX_FILE_SIZE_MB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
        return { valid: false, error: `Размер файла не может превышать ${MAX_FILE_SIZE_MB} МБ` };
    }

    return { valid: true, error: null };
};

// Валидировать URL изображения
const validateImageUrl = (url) => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};
