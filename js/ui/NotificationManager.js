// Показать успешное сообщение
const showSuccess = (message, duration = 3000) => {
    const notification = createNotificationElement(message, 'success');
    showNotification(notification, duration);
};

// Показать сообщение об ошибке
const showError = (message, duration = 3000) => {
    const notification = createNotificationElement(message, 'error');
    showNotification(notification, duration);
};

// Показать информационное сообщение
const showInfo = (message, duration = 3000) => {
    const notification = createNotificationElement(message, 'info');
    showNotification(notification, duration);
};

// Показать сообщение предупреждения
const showWarning = (message, duration = 3000) => {
    const notification = createNotificationElement(message, 'warning');
    showNotification(notification, duration);
};

// Создать элемент уведомления
const createNotificationElement = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type]}</span>
            <span class="notification-message">${escapeHTML(message)}</span>
            <button class="notification-close">×</button>
        </div>
    `;
    
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    return notification;
};

// Показать уведомление на экран
const showNotification = (notification, duration) => {
    const container = document.getElementById('notificationsContainer');
    
    if (!container) {
        console.warn('Контейнер для уведомлений не найден');
        return;
    }
    
    container.appendChild(notification);
    
    // Анимация входа
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Автоматическое удаление
    if (duration > 0) {
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, duration);
    }
};

// Показать подтверждение (modal)
const showConfirm = (title, message, onConfirm, onCancel) => {
    const modal = document.createElement('div');
    modal.className = 'modal-confirm';
    
    modal.innerHTML = `
        <div class="modal-confirm-content">
            <h3 class="modal-confirm-title">${escapeHTML(title)}</h3>
            <p class="modal-confirm-message">${escapeHTML(message)}</p>
            <div class="modal-confirm-actions">
                <button class="btn btn-secondary" id="cancelBtn">Отмена</button>
                <button class="btn btn-primary" id="confirmBtn">Подтвердить</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const confirmBtn = modal.querySelector('#confirmBtn');
    const cancelBtn = modal.querySelector('#cancelBtn');
    
    const closeModal = () => {
        modal.remove();
    };
    
    confirmBtn.addEventListener('click', () => {
        if (onConfirm) onConfirm();
        closeModal();
    });
    
    cancelBtn.addEventListener('click', () => {
        if (onCancel) onCancel();
        closeModal();
    });
};

// Показать prompt (ввод текста)
const showPrompt = (title, placeholder, onSubmit, onCancel) => {
    const modal = document.createElement('div');
    modal.className = 'modal-prompt';
    
    modal.innerHTML = `
        <div class="modal-prompt-content">
            <h3 class="modal-prompt-title">${escapeHTML(title)}</h3>
            <input type="text" class="modal-prompt-input" placeholder="${escapeHTML(placeholder)}">
            <div class="modal-prompt-actions">
                <button class="btn btn-secondary" id="cancelBtn">Отмена</button>
                <button class="btn btn-primary" id="submitBtn">Отправить</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const input = modal.querySelector('.modal-prompt-input');
    const submitBtn = modal.querySelector('#submitBtn');
    const cancelBtn = modal.querySelector('#cancelBtn');
    
    input.focus();
    
    const closeModal = () => {
        modal.remove();
    };
    
    const handleSubmit = () => {
        const value = input.value.trim();
        if (value && onSubmit) {
            onSubmit(value);
        }
        closeModal();
    };
    
    submitBtn.addEventListener('click', handleSubmit);
    cancelBtn.addEventListener('click', () => {
        if (onCancel) onCancel();
        closeModal();
    });
    
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    });
};

// Показать загрузку
const showLoading = (message = 'Загрузка...') => {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.id = 'globalLoader';
    
    loader.innerHTML = `
        <div class="loader-content">
            <div class="spinner"></div>
            <p class="loader-message">${escapeHTML(message)}</p>
        </div>
    `;
    
    document.body.appendChild(loader);
    return loader;
};

// Скрыть загрузку
const hideLoading = () => {
    const loader = document.getElementById('globalLoader');
    if (loader) {
        loader.remove();
    }
};

// Обновить значок уведомлений
const updateNotificationBadge = (count) => {
    const badge = document.getElementById('notificationBadge');
    if (badge) {
        badge.textContent = count;
        if (count > 0) {
            badge.classList.add('active');
        } else {
            badge.classList.remove('active');
        }
    }
};

// Скопировать текст в буфер обмена
const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
        showSuccess('Скопировано в буфер обмена');
    }).catch(() => {
        showError('Не удалось скопировать');
    });
};

// Поделиться (если браузер поддерживает)
const share = (title, text, url) => {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: url
        }).catch(err => console.log('Ошибка при попытке поделиться:', err));
    } else {
        showWarning('Функция поделиться не поддерживается');
    }
};
