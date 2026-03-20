// Seleciona todos os elementos que têm a classe 'fade-in'
const elementsToFadeIn = document.querySelectorAll('.fade-in');

// Configura o observador
const observerOptions = {
    root: null, // Usa o viewport (tela inteira)
    rootMargin: '0px',
    threshold: 0.2 // A animação dispara quando 20% do elemento aparece na tela
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Se o elemento entrou na tela
        if (entry.isIntersecting) {
            entry.target.classList.add('visible'); // Adiciona a classe que faz aparecer
            observer.unobserve(entry.target); // Para de observar depois que já apareceu
        }
    });
}, observerOptions);

// Inicia a observação em cada elemento
elementsToFadeIn.forEach(element => {
    observer.observe(element);
});

// --- LÓGICA DO MODO ESCURO (LINKWAVE) ---

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

// 1. Verificar se o usuário já escolheu o modo escuro antes
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.innerText = '☀️'; // Muda para sol se estiver escuro
}

// 2. Escutar o clique no botão de alternância
themeToggle.addEventListener('click', () => {
    // Alterna a classe .dark-mode no <body>
    body.classList.toggle('dark-mode');

    // Verifica se o modo escuro está ativo agora
    if (body.classList.contains('dark-mode')) {
        themeIcon.innerText = '☀️'; // Ícone de Sol
        localStorage.setItem('theme', 'dark'); // Salva a preferência
    } else {
        themeIcon.innerText = '🌙'; // Ícone de Lua
        localStorage.setItem('theme', 'light'); // Salva a preferência
    }
});