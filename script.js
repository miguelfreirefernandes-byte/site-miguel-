/* ==========================================================================
   CONFIGURAÇÃO INICIAL
   Garante que o script só rode após o HTML estar totalmente carregado.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    
    // Executa as funções principais
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimation();
});

/* ==========================================================================
   1. MENU MOBILE (HAMBÚRGUER)
   Ativa/desativa o menu em telas menores.
   ========================================================================== */
function initMobileMenu() {
    // Seleciona o botão do menu e a lista de links (ajuste as classes se necessário)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('nav ul');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Acessibilidade: atualiza o estado do aria-expanded
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }
}

/* ==========================================================================
   2. ROLAGEM SUAVE (SMOOTH SCROLL)
   Faz a página deslizar suavemente ao clicar em links internos (#)
   ========================================================================== */
function initSmoothScroll() {
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ==========================================================================
   3. ANIMAÇÃO AO ROLAR A PÁGINA (SCROLL ANIMATION)
   Efeito simples para fazer elementos (como os .cards) surgirem na tela.
   ========================================================================== */
function initScrollAnimation() {
    // Adicione a classe 'animate-me' nos elementos HTML que deseja animar
    const elementsToAnimate = document.querySelectorAll('.animate-me');
    
    if (elementsToAnimate.length === 0) return;

    const observerOptions = {
        root: null, // usa a viewport do navegador
        threshold: 0.1, // dispara quando 10% do elemento aparece
        rootMargin: "0px 0px -50px 0px" // dispara um pouco antes do elemento aparecer totalmente
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona uma classe que você pode estilizar no CSS para dar fade-in
                entry.target.classList.add('visible');
                // Para a animação rodar apenas uma vez, descomente a linha abaixo:
                // observer.unobserve(entry.target);
            } else {
                // Remove se quiser que a animação aconteça toda vez que rolar a página
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    elementsToAnimate.forEach(element => scrollObserver.observe(element));
}

/* ==========================================================================
   4. EXEMPLO EXTRA: INTERAÇÃO DE BOTÃO
   ========================================================================== */
const mainButtons = document.querySelectorAll('.btn');
mainButtons.forEach(button => {
    button.addEventListener('click', () => {
        console.log('Botão clicado! Adicione sua lógica personalizada aqui.');
    });
});