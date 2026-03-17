// =============================================
// WALI BANK - MAIN JAVASCRIPT
// Efeitos, animações e funcionalidades
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔥 Wali Bank - O banco mais lindo do mundo');
    
    // Inicializar todas as funcionalidades
    initHeader();
    initEyeTracking();
    initParticles();
    initMobileMenu();
    initCounters();
    initCard3D();
    initFloatingElements();
    initSmoothScroll();
    initLanguageSelector();
    initTestimonials();
});

// =============================================
// HEADER SCROLL EFFECT
// =============================================
function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// =============================================
// EYE TRACKING - Olho que segue o mouse
// =============================================
function initEyeTracking() {
    const pupils = document.querySelectorAll('.eye-pupil, .eye-pupil-big');
    const eyes = document.querySelectorAll('.logo-eye, .floating-eye');
    
    if (pupils.length === 0) return;
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        pupils.forEach((pupil, index) => {
            const eye = eyes[index] || eyes[0];
            if (!eye) return;
            
            const eyeRect = eye.getBoundingClientRect();
            const eyeCenterX = eyeRect.left + eyeRect.width / 2;
            const eyeCenterY = eyeRect.top + eyeRect.height / 2;
            
            // Calcular ângulo
            const angle = Math.atan2(mouseY - eyeCenterY, mouseX - eyeCenterX);
            
            // Limitar movimento
            const maxMove = 10;
            const moveX = Math.cos(angle) * maxMove;
            const moveY = Math.sin(angle) * maxMove;
            
            pupil.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
        });
    });
}

// =============================================
// PARTICLE SYSTEM - Partículas inteligentes
// =============================================
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Estilo da partícula
    particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 1}px;
        height: ${Math.random() * 4 + 1}px;
        background: rgba(201, 164, 91, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: floatParticle ${Math.random() * 10 + 10}s linear infinite;
        opacity: ${Math.random() * 0.5 + 0.2};
    `;
    
    container.appendChild(particle);
}

// Adicionar animação de partículas
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes floatParticle {
        0% {
            transform: translate(0, 0) rotate(0deg);
        }
        25% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg);
        }
        50% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg);
        }
        75% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg);
        }
        100% {
            transform: translate(0, 0) rotate(0deg);
        }
    }
`;
document.head.appendChild(particleStyle);

// =============================================
// MOBILE MENU
// =============================================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const headerActions = document.querySelector('.header-actions');
    
    if (!menuBtn || !navMenu) return;
    
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        if (headerActions) headerActions.classList.toggle('active');
        
        // Animação do botão
        const spans = menuBtn.querySelectorAll('span');
        if (menuBtn.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// =============================================
// COUNTERS ANIMADOS
// =============================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent) || 0;
        if (target === 0) return;
        
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString();
            }
        }, 20);
    });
}

// =============================================
// CARD 3D INTERATIVO
// =============================================
function initCard3D() {
    const card = document.getElementById('card3D');
    const container = document.getElementById('card3DContainer');
    
    if (!card || !container) return;
    
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0) rotateY(0)';
    });
}

// =============================================
// FLOATING ELEMENTS
// =============================================
function initFloatingElements() {
    const elements = document.querySelectorAll('.float-item');
    
    elements.forEach((el, index) => {
        const delay = index * 0.5;
        const duration = 5 + index;
        
        el.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
    });
}

// =============================================
// SMOOTH SCROLL
// =============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// =============================================
// LANGUAGE SELECTOR
// =============================================
function initLanguageSelector() {
    const langBtn = document.getElementById('langBtn');
    const langLinks = document.querySelectorAll('.lang-dropdown a');
    
    if (!langBtn) return;
    
    // Detectar idioma da URL
    const urlParams = new URLSearchParams(window.location.search);
    const lang = urlParams.get('lang') || 'pt';
    
    updateLanguageButton(lang);
    
    langLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const newLang = link.getAttribute('href').split('=')[1];
            window.location.href = `?lang=${newLang}`;
        });
    });
}

function updateLanguageButton(lang) {
    const langBtn = document.getElementById('langBtn');
    if (!langBtn) return;
    
    const flagMap = {
        'pt': 'ao',
        'en': 'gb',
        'fr': 'fr',
        'es': 'es'
    };
    
    const country = flagMap[lang] || 'ao';
    
    langBtn.innerHTML = `
        <span class="fi fi-${country}"></span>
        <span>${lang.toUpperCase()}</span>
        <i class="fas fa-chevron-down"></i>
    `;
}

// =============================================
// TESTIMONIALS SLIDER
// =============================================
function initTestimonials() {
    const slides = document.querySelectorAll('.testimonial-slide');
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// =============================================
// COPY TO CLIPBOARD
// =============================================
window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('IBAN copiado!', 'success');
    }).catch(() => {
        showNotification('Erro ao copiar', 'error');
    });
};

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#00ff87' : '#ff4444'};
        color: #030014;
        padding: 15px 30px;
        border-radius: 30px;
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Adicionar estilos de notificação
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyle);

// =============================================
// PARALLAX EFFECT
// =============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    document.querySelectorAll('.floating-shapes .shape').forEach((shape, index) => {
        const speed = 0.1 + (index * 0.05);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// =============================================
// PREVENT DEFAULT PARA LINKS VAZIOS
// =============================================
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => e.preventDefault());
});