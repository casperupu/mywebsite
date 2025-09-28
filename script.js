// Основной модуль приложения
const App = {
    // Инициализация приложения
    init() {
        this.bindEvents();
        this.setCurrentYear();
        this.loadUserPreferences();
        console.log('Приложение инициализировано');
    },

    // Привязка событий
    bindEvents() {
        // Навигация
        this.bindNavigation();

        // Форма обратной связи
        this.bindForm();

        // Модальное окно
        this.bindModal();

        // Карточки услуг
        this.bindCards();

        // Плавная прокрутка
        this.bindSmoothScroll();

        // Обработчики изображений
        this.bindImageEvents();
    },

    // Навигационное меню
    bindNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Гамбургер меню
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Закрытие меню при клике на ссылку
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Изменение стиля навигации при прокрутке
        window.addEventListener('scroll', this.throttle(this.handleScroll, 100));
    },

    // Обработчик прокрутки с троттлингом
    handleScroll() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(44, 62, 80, 0.95)';
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.background = 'var(--secondary-color)';
            navbar.style.padding = '1rem 0';
        }
    },

    // Троттлинг для оптимизации производительности
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    },

    // Форма обратной связи
    bindForm() {
        const form = document.getElementById('contact-form');
        const formMessage = document.getElementById('form-message');

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            if (this.validateForm()) {
                this.submitForm(form, formMessage);
            }
        });

        // Валидация в реальном времени
        this.bindRealTimeValidation();
    },

    // Валидация формы
    validateForm() {
        let isValid = true;
        const fields = [
            { id: 'name', validator: this.validateName },
            { id: 'email', validator: this.validateEmail },
            { id: 'message', validator: this.validateMessage }
        ];

        fields.forEach(field => {
            const element = document.getElementById(field.id);
            const errorElement = document.getElementById(`${field.id}-error`);

            if (!field.validator(element.value)) {
                this.showError(element, errorElement, this.getErrorMessage(field.id));
                isValid = false;
            } else {
                this.hideError(element, errorElement);
            }
        });

        return isValid;
    },

    // Валидаторы
    validateName(name) {
        return name.trim().length >= 2;
    },

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    validateMessage(message) {
        return message.trim().length >= 10;
    },

    // Сообщения об ошибках
    getErrorMessage(fieldId) {
        const messages = {
            name: 'Имя должно содержать минимум 2 символа',
            email: 'Введите корректный email адрес',
            message: 'Сообщение должно содержать минимум 10 символов'
        };
        return messages[fieldId];
    },

    // Отображение ошибок
    showError(input, errorElement, message) {
        input.style.borderColor = 'var(--accent-color)';
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    },

    hideError(input, errorElement) {
        input.style.borderColor = '#ddd';
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    },

    // Валидация в реальном времени
    bindRealTimeValidation() {
        const inputs = document.querySelectorAll('#contact-form input, #contact-form textarea');

        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const errorElement = document.getElementById(`${input.id}-error`);
                const validator = this.getValidator(input.id);

                if (validator && !validator(input.value)) {
                    this.showError(input, errorElement, this.getErrorMessage(input.id));
                } else {
                    this.hideError(input, errorElement);
                }
            });
        });
    },

    getValidator(fieldId) {
        const validators = {
            name: this.validateName,
            email: this.validateEmail,
            message: this.validateMessage
        };
        return validators[fieldId];
    },

    // Отправка формы (имитация)
    submitForm(form, formMessage) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Имитация AJAX запроса
        this.showLoading(form);

        setTimeout(() => {
            this.hideLoading(form);
            formMessage.textContent = 'Сообщение успешно отправлено!';
            formMessage.className = 'form-message success';
            form.reset();

            // Сохранение предпочтений пользователя
            this.saveUserPreferences(data);

            // Скрытие сообщения через 5 секунд
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }, 2000);
    },

    showLoading(form) {
        const submitBtn = form.querySelector('.submit-btn');
        submitBtn.textContent = 'Отправка...';
        submitBtn.disabled = true;
    },

    hideLoading(form) {
        const submitBtn = form.querySelector('.submit-btn');
        submitBtn.textContent = 'Отправить';
        submitBtn.disabled = false;
    },

    // Модальное окно
    bindModal() {
        const modal = document.getElementById('modal');
        const ctaButton = document.getElementById('cta-button');
        const closeBtn = document.querySelector('.close');
        const modalClose = document.getElementById('modal-close');

        // Открытие модального окна
        ctaButton.addEventListener('click', () => {
            this.openModal(modal);
        });

        // Закрытие модального окна
        const closeModal = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };

        closeBtn.addEventListener('click', closeModal);
        modalClose.addEventListener('click', closeModal);

        // Закрытие при клике вне модального окна
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Закрытие по ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                closeModal();
            }
        });
    },

    openModal(modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    },

    // Карточки услуг
    bindCards() {
        const cards = document.querySelectorAll('.card');

        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.classList.contains('card-btn')) {
                    this.handleCardClick(card);
                }
            });

            // Анимация при наведении
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    },

    handleCardClick(card) {
        const service = card.querySelector('h3').textContent;
        const price = card.querySelector('.price').textContent;

        alert(`Вы выбрали: ${service}\n${price}`);

        // Анимация клика
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 150);
    },

    // Плавная прокрутка
    bindSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();

                const targetId = link.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    },

    // События для изображений
    bindImageEvents() {
        const aboutImg = document.getElementById('about-img');

        aboutImg.addEventListener('load', () => {
            console.log('Изображение загружено успешно');
        });

        aboutImg.addEventListener('error', () => {
            console.log('Ошибка загрузки изображения');
            aboutImg.src = 'https://via.placeholder.com/400x300/3498db/ffffff?text=Изображение+не+загружено';
        });
    },

    // Установка текущего года в футере
    setCurrentYear() {
        const yearElement = document.querySelector('.footer p');
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
    },

    // Сохранение предпочтений пользователя в LocalStorage
    saveUserPreferences(data) {
        const preferences = {
            name: data.name,
            email: data.email,
            lastContact: new Date().toISOString(),
            newsletter: data.newsletter === 'on'
        };

        localStorage.setItem('userPreferences', JSON.stringify(preferences));
        console.log('Предпочтения пользователя сохранены:', preferences);
    },

    // Загрузка предпочтений пользователя
    loadUserPreferences() {
        const saved = localStorage.getItem('userPreferences');
        if (saved) {
            const preferences = JSON.parse(saved);
            console.log('Загружены предпочтения пользователя:', preferences);

            // Автозаполнение формы
            this.autoFillForm(preferences);
        }
    },

    // Автозаполнение формы
    autoFillForm(preferences) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const newsletter = document.getElementById('newsletter');

        if (nameInput && preferences.name) {
            nameInput.value = preferences.name;
        }
        if (emailInput && preferences.email) {
            emailInput.value = preferences.email;
        }
        if (newsletter && preferences.newsletter) {
            newsletter.checked = true;
        }
    }
};

// Инициализация приложения после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Обработчик ошибок
window.addEventListener('error', (e) => {
    console.error('Произошла ошибка:', e.error);
});

// Demo: Работа с современным JavaScript (ES6+)
class DemoFeatures {
    static demonstrateES6() {
        // Стрелочные функции
        const numbers = [1, 2, 3, 4, 5];
        const squared = numbers.map(n => n * n);
        console.log('Квадраты чисел:', squared);

        // Деструктуризация
        const user = { name: 'John', age: 30, city: 'Moscow' };
        const { name, age } = user;
        console.log(`Пользователь: ${name}, возраст: ${age}`);

        // Шаблонные строки
        const greeting = `Привет, ${name}! Тебе ${age} лет.`;
        console.log(greeting);

        // Spread оператор
        const newUser = { ...user, country: 'Russia' };
        console.log('Новый пользователь:', newUser);

        // Промисы
        this.demoPromise();
    }

    static async demoPromise() {
        try {
            const result = await this.fakeApiCall();
            console.log('Результат API вызова:', result);
        } catch (error) {
            console.error('Ошибка API:', error);
        }
    }

    static fakeApiCall() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                Math.random() > 0.5 ?
                    resolve({ data: 'Успешный ответ API' }) :
                    reject(new Error('Ошибка API'));
            }, 1000);
        });
    }
}

// Демонстрация возможностей ES6+
DemoFeatures.demonstrateES6();