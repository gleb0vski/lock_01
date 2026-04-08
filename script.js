// Swiper - Бренды
const brandsSlider = new Swiper('.brands-slider', {
    slidesPerView: 'auto',
    spaceBetween: 16,
    loop: true,
    speed: 3000,
    autoplay: {
        delay: 0,
        disableOnInteraction: false
    },
    breakpoints: {
        320: { slidesPerView: 2 },
        640: { slidesPerView: 3 },
        1024: { slidesPerView: 5 }
    }
});

// Swiper - Галерея
const gallerySlider = new Swiper('.gallery-slider', {
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    }
});

// Swiper - Отзывы (3 на десктопе)
const reviewsSlider = new Swiper('.reviews-slider', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    breakpoints: {
        768: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
});

// Слайдер для секции "Обо мне"
const aboutSwiper = new Swiper('.about-swiper', {
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    }
});

// Аккордеон вопросов
document.querySelectorAll('.question-item').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// Бургер-меню
const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');
const overlay = document.querySelector('.overlay');

function closeMenu() {
    burger.classList.remove('active');
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function openMenu() {
    burger.classList.add('active');
    mobileMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

if (burger) {
    burger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

if (overlay) {
    overlay.addEventListener('click', closeMenu);
}

// Плавный скролл
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            closeMenu();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Floating widget toggle
const floatingWidget = document.querySelector('.floating-widget');
const floatingBtn = document.querySelector('#floatingMainBtn');

if (floatingBtn) {
    floatingBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        floatingWidget.classList.toggle('active');
    });
    
    // Закрытие при клике вне виджета
    document.addEventListener('click', (e) => {
        if (!floatingWidget.contains(e.target)) {
            floatingWidget.classList.remove('active');
        }
    });
}