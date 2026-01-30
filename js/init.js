// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Инициализируем приложение
        initializeApp();
        
        console.log('YSocial приложение готово к работе! 🚀');
    } catch (error) {
        console.error('Ошибка инициализации приложения:', error);
        showError('Ошибка при загрузке приложения. Пожалуйста, перезагрузите страницу.');
    }
});

// Обработчик ошибок в глобальной области
window.addEventListener('error', (event) => {
    console.error('Глобальная ошибка:', event.error);
});

// Обработчик необработанных promise отклонений
window.addEventListener('unhandledrejection', (event) => {
    console.error('Необработанное отклонение Promise:', event.reason);
});
