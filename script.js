// Основные интерактивные элементы
document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Закрытие меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Видеоплеер
    const playBtn = document.getElementById('play-trailer');
    const closeBtn = document.getElementById('close-video');
    const videoWrapper = document.getElementById('video-wrapper');
    const playerOverlay = document.querySelector('.player-overlay');
    
    if (playBtn) {
        playBtn.addEventListener('click', function() {
            playerOverlay.style.display = 'none';
            videoWrapper.style.display = 'block';
            
            // Автовоспроизведение
            const iframe = videoWrapper.querySelector('iframe');
            iframe.src = iframe.src + "&autoplay=1";
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            playerOverlay.style.display = 'flex';
            videoWrapper.style.display = 'none';
            
            // Остановка видео
            const iframe = videoWrapper.querySelector('iframe');
            const src = iframe.src.replace("&autoplay=1", "");
            iframe.src = src;
        });
    }
    
    // Плавный скролл
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Анимация при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами
    document.querySelectorAll('.about-card, .character-card, .science-card, .platform-card').forEach(el => {
        observer.observe(el);
    });
    
    // Динамические звезды
    createStars();
    
    // Эффект параллакса
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const stars = document.querySelector('.stars');
        if (stars) {
            stars.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
});

// Создание звездного фона
function createStars() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;
    
    // Очищаем существующие звезды
    starsContainer.innerHTML = '';
    
    // Создаем 200 звезд
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star-particle';
        
        // Случайные параметры
        const size = Math.random() * 3 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 10 + 5;
        const delay = Math.random() * 5;
        
        star.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: white;
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            opacity: ${Math.random() * 0.5 + 0.2};
            animation: twinkle ${duration}s infinite ${delay}s;
        `;
        
        starsContainer.appendChild(star);
    }
    
    // Добавляем анимацию мерцания
    const style = document.createElement('style');
    style.textContent = `
        @keyframes twinkle {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

// Эффект наведения на карточки
document.querySelectorAll('.character-card, .platform-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Обновление счетчика времени
function updateTimeCounter() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        if (counter.textContent === '169') {
            // Анимация счетчика для времени фильма
            let current = 0;
            const target = 169;
            const increment = target / 100;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.floor(current);
                    setTimeout(updateCounter, 20);
                } else {
                    counter.textContent = target;
                }
            };
            
            // Запускаем через 1 секунду после загрузки
            setTimeout(updateCounter, 1000);
        }
    });
}

// Запускаем при полной загрузке страницы
window.addEventListener('load', function() {
    updateTimeCounter();
    
    // Плавное появление страницы
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});