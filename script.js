/**
 * Script.js - Funcionalidades interactivas del portafolio
 * Incluye: menú móvil, navegación suave, scroll animations
 */

// ============================================
// MENÚ MÓVIL
// ============================================

/**
 * Inicializa el menú móvil
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    // Toggle del menú
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Cerrar menú al hacer clic en un enlace
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.classList.remove('active');
            }
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar') && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.classList.remove('active');
            }
        }
    });
}

// ============================================
// NAVEGACIÓN SUAVE
// ============================================

/**
 * Añade comportamiento de scroll suave a los enlaces de navegación
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Ignorar si es solo "#"
            if (href === '#') return;

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Calcular la posición considerando la navbar sticky
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// ANIMACIONES AL SCROLL
// ============================================

/**
 * Observa elementos y añade animaciones cuando entran en viewport
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos animables
    const animatableElements = document.querySelectorAll(
        '.project-card, .skill-category, .stat'
    );

    animatableElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(10px)';
        observer.observe(element);
    });
}

// ============================================
// INDICADOR DE NAVEGACIÓN ACTIVA
// ============================================

/**
 * Resalta el enlace de navegación correspondiente a la sección visible
 */
function initActiveNavIndicator() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const navHeight = document.querySelector('.navbar').offsetHeight;

            if (window.pageYOffset >= sectionTop - navHeight - 50) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// EFECTO PARALLAX SUAVE
// ============================================

/**
 * Añade un efecto parallax suave a la sección hero
 */
function initParallax() {
    const hero = document.querySelector('.hero');
    
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        if (scrollPosition < heroHeight) {
            hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
        }
    });
}

// ============================================
// VALIDACIÓN Y ENVÍO DE FORMULARIO (si existe)
// ============================================

/**
 * Inicializa validación de formulario de contacto si existe
 */
function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener datos del formulario
        const formData = new FormData(form);
        
        // Validación básica
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        if (!name || !email || !message) {
            showNotification('Por favor, completa todos los campos', 'error');
            return;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Por favor, ingresa un email válido', 'error');
            return;
        }

        // Aquí iría la lógica para enviar el formulario
        showNotification('¡Mensaje enviado correctamente!', 'success');
        form.reset();
    });
}

// ============================================
// NOTIFICACIONES
// ============================================

/**
 * Muestra una notificación temporal
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación: 'success', 'error', 'info'
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideInLeft 0.3s ease-in-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// COPIAR AL PORTAPAPELES
// ============================================

/**
 * Copia texto al portapapeles
 * @param {string} text - Texto a copiar
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('¡Copiado al portapapeles!', 'success');
    }).catch(() => {
        showNotification('Error al copiar', 'error');
    });
}

// ============================================
// DETECCIÓN DE TEMA DEL SISTEMA
// ============================================

/**
 * Detecta y aplica el tema preferido del sistema (opcional)
 */
function initThemeDetection() {
    // Verificar si el navegador soporta preferencia de tema
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').media !== 'not all') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (prefersDark) {
            // Aquí se podría aplicar un tema oscuro si se implementa
            // document.documentElement.setAttribute('data-theme', 'dark');
        }
    }
}

// ============================================
// PERFORMANCE: Lazy Loading de imágenes
// ============================================

/**
 * Implementa lazy loading para imágenes
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback para navegadores sin soporte
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

// ============================================
// INICIALIZACIÓN PRINCIPAL
// ============================================

/**
 * Ejecuta todas las inicializaciones cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portafolio cargado correctamente');
    
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initActiveNavIndicator();
    initParallax();
    initContactForm();
    initThemeDetection();
    initLazyLoading();
});

// ============================================
// UTILIDADES GLOBALES
// ============================================

/**
 * Utilidad para hacer debugging más fácil
 */
window.portfolio = {
    showNotification,
    copyToClipboard,
    version: '1.0.0'
};

console.log('Portafolio v1.0.0 - Yarlin Anyelis Rivera Rondón');
