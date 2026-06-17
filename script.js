// ==============================
// SCROLL SUAVE (Optimizado)
// ==============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);

        if (target) {
            // Calculamos un pequeño offset por si el menú tapa el título
            const headerOffset = 70; 
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});


// ==============================
// ANIMACIONES CON INTERSECTION OBSERVER
// ==============================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.1 // Bajamos un poco el umbral para que la animación dispare antes
});


// Elementos a animar al hacer scroll 
// AGREGAMOS: #certifications para que también se anime
const elements = document.querySelectorAll('.card, .hero-text, .about, .contact, #certifications');

elements.forEach(el => {
    observer.observe(el);
});


// ==============================
// EFECTO HOVER DINÁMICO (Cálculo de posición de luz)
// ==============================
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    });
});