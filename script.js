// --- ANIMAÇÕES DE SCROLL (FADE IN) ---
const elementsToFadeIn = document.querySelectorAll('.fade-in');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Dispara um pouco mais cedo (15%) para ficar mais fluido
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

elementsToFadeIn.forEach(element => {
    observer.observe(element);
});

// --- LÓGICA DO MODO ESCURO (LINKWAVE) ---
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

// 1. Verificar se o usuário já escolheu o modo escuro antes
const currentTheme = localStorage.getItem('theme');

// Aplica o tema salvo logo no carregamento para evitar 'flashs'
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.innerText = '☀️';
} else {
    themeIcon.innerText = '🌙';
}

// 2. Escutar o clique no botão de alternância
themeToggle.addEventListener('click', () => {
    // Alterna a classe .dark-mode no <body>
    body.classList.toggle('dark-mode');

    // Verifica se o modo escuro está ativo agora
    if (body.classList.contains('dark-mode')) {
        themeIcon.innerText = '☀️'; // Ícone de Sol
        // Um pequeno efeito de rotação no ícone pelo JS opcional
        themeIcon.style.transform = 'rotate(180deg)'; 
        themeIcon.style.transition = 'transform 0.3s ease';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.innerText = '🌙'; // Ícone de Lua
        themeIcon.style.transform = 'rotate(0deg)';
        localStorage.setItem('theme', 'light');
    }
});