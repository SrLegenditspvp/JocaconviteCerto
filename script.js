/* 
   LOGICA E INTERAÇÕES PREMIUM - PURE JAVASCRIPT
   Convite Premium Disney Safari - Joaquim 2 Anos
   Foco em Performance Mobile e Transições Fluidas
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. CONFIGURAÇÕES FÁCEIS DE PERSONALIZAR
    // ==========================================
    const CONFIG = {
        whatsappNumber: '5516992995226', // Número real configurado (+55 16 99299-5226)
        rsvpMessage: 'Olá! Confirmo presença no aniversário do Joaquim.',
        introDurationMs: 3000 // Duração da animação de loading (3 segundos)
    };

    // ==========================================
    // 2. CONFIGURAR LINK DO WHATSAPP AUTOMATICAMENTE
    // ==========================================
    const setupRsvpBtn = () => {
        const whatsappBtn = document.getElementById('whatsapp-rsvp-btn');
        if (whatsappBtn) {
            const encodedText = encodeURIComponent(CONFIG.rsvpMessage);
            whatsappBtn.href = `https://api.whatsapp.com/send?phone=${CONFIG.whatsappNumber}&text=${encodedText}`;
        }
    };
    setupRsvpBtn();

    // ==========================================
    // 3. ANIMAÇÃO DE INTRO E SIMULAÇÃO DE LOADING
    // ==========================================
    const runCinematicLoader = () => {
        const body = document.body;
        const introScreen = document.getElementById('intro-screen');
        const mainContent = document.getElementById('main-content');
        const loaderBar = document.getElementById('loader-bar');
        const loaderPercentage = document.getElementById('loader-percentage');
        
        body.classList.add('loading'); // Trava o scroll

        let currentPercent = 0;
        const intervalTime = 40; // intervalo de atualização em ms
        const step = 100 / (CONFIG.introDurationMs / intervalTime);

        const progressInterval = setInterval(() => {
            // Incremento incremental com variação para parecer realista
            const randomAdd = Math.random() * 2 + step - 0.5;
            currentPercent = Math.min(currentPercent + randomAdd, 100);
            
            // Atualiza o visual
            if (loaderBar) loaderBar.style.width = `${currentPercent}%`;
            if (loaderPercentage) loaderPercentage.textContent = `${Math.floor(currentPercent)}%`;

            // Quando atinge 100%, finaliza o loader e transiciona
            if (currentPercent >= 100) {
                clearInterval(progressInterval);
                setTimeout(revealMainInvitation, 300);
            }
        }, intervalTime);

        // Revela o Convite Principal com Transição Premium
        function revealMainInvitation() {
            // Remove a intro com fade suave
            if (introScreen) {
                introScreen.classList.add('fade-out');
            }
            
            // Libera o scroll no body
            body.classList.remove('loading');

            // Mostra o contêiner principal e inicia a revelação dos cards
            if (mainContent) {
                mainContent.classList.remove('hidden');
                // Pequeno delay para garantir que o display block foi processado
                setTimeout(() => {
                    mainContent.style.opacity = '1';
                    // Dispara a inicialização dos observadores
                    initScrollReveal();
                }, 100);
            }

            // Remove a intro do DOM após a transição de 1.2s para otimizar memória
            setTimeout(() => {
                if (introScreen) introScreen.remove();
            }, 1500);
        }
    };

    // ==========================================
    // 4. INTERSECTION OBSERVER (REVEAL ON SCROLL)
    // ==========================================
    const initScrollReveal = () => {
        const revealElements = document.querySelectorAll(
            '.reveal-fade-up, .reveal-fade-in, .reveal-zoom, .reveal-slide-left, .reveal-slide-right'
        );

        if ('IntersectionObserver' in window) {
            const observerOptions = {
                root: null, // viewport
                rootMargin: '0px 0px -60px 0px', // Aciona um pouco antes de aparecer no centro da tela
                threshold: 0.12 // Exige que 12% do elemento esteja visível
            };

            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        // Para de observar para manter o elemento ativado
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            revealElements.forEach(element => {
                revealObserver.observe(element);
            });
        } else {
            // Fallback caso o navegador seja antigo: ativa tudo diretamente
            revealElements.forEach(element => element.classList.add('active'));
        }
    };

    // ==========================================
    // 5. PARALLAX SUAVE MOBILE-OPTIMIZED (60FPS)
    // ==========================================
    const initParallaxLeaves = () => {
        const leaves = document.querySelectorAll('.parallax-leaf, .bg-watermark');
        if (leaves.length === 0) return;

        let lastScrollY = window.scrollY;
        let ticking = false;

        const updateParallax = () => {
            const scrollY = window.scrollY;
            
            leaves.forEach(leaf => {
                const speed = parseFloat(leaf.getAttribute('data-speed')) || 1;
                // Aplica deslocamento vertical suave baseado na velocidade do atributo
                const yOffset = (scrollY * 0.08 * speed);
                
                // Mantém o deslocamento dentro de limites saudáveis para não quebrar o layout
                const clampedOffset = Math.max(-100, Math.min(100, yOffset));
                
                // Aplica transformações combinando a rotação padrão (estilizada por CSS) com a rolagem
                if (leaf.classList.contains('leaf-top-left')) {
                    leaf.style.transform = `translate3d(0, ${clampedOffset}px, 0) rotate(${clampedOffset * 0.08}deg)`;
                } else if (leaf.classList.contains('leaf-mid-right')) {
                    leaf.style.transform = `translate3d(0, ${clampedOffset}px, 0) scaleX(-1) rotate(${-clampedOffset * 0.08}deg)`;
                } else if (leaf.classList.contains('leaf-bottom-left')) {
                    leaf.style.transform = `translate3d(0, ${clampedOffset}px, 0) rotate(${-clampedOffset * 0.05}deg)`;
                } else if (leaf.classList.contains('watermark-paw')) {
                    leaf.style.transform = `translate3d(0, ${clampedOffset}px, 0) rotate(${-18 + clampedOffset * 0.03}deg)`;
                } else if (leaf.classList.contains('watermark-compass')) {
                    leaf.style.transform = `translate3d(0, ${clampedOffset}px, 0) rotate(${15 - clampedOffset * 0.04}deg)`;
                } else if (leaf.classList.contains('watermark-monstera')) {
                    leaf.style.transform = `translate3d(0, ${clampedOffset}px, 0) rotate(${35 + clampedOffset * 0.05}deg)`;
                }
            });

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            lastScrollY = window.scrollY;
            
            // Throttle por requestAnimationFrame para desempenho mobile perfeito
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateParallax();
                    ticking = false;
                });
                ticking = true;
            }
        });
    };
    initParallaxLeaves();

    // ==========================================
    // 6. MICRO-INTERAÇÕES: EFEITO DE CLIQUE EM BOTÕES (RIPPLE EFFECT)
    // ==========================================
    const initButtonRipples = () => {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Previne cliques fantasmas em links de ação rápida
                const ripple = this.querySelector('.btn-ripple');
                
                if (ripple) {
                    const rect = this.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    
                    // Coordenadas relativas ao clique
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;
                    
                    ripple.style.width = ripple.style.height = `${size}px`;
                    ripple.style.left = `${x}px`;
                    ripple.style.top = `${y}px`;
                    
                    ripple.style.transform = 'scale(0)';
                    ripple.style.opacity = '1';
                    
                    // Força reflow
                    ripple.offsetHeight;
                    
                    ripple.style.transform = 'scale(2)';
                    ripple.style.opacity = '0';
                    ripple.style.transition = 'transform 0.5s ease-out, opacity 0.5s ease-out';
                }
            });
        });
    };
    initButtonRipples();

    // Inicia a intro cinematográfica assim que a página é desenhada
    runCinematicLoader();
});
