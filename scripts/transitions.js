/* ============================================
   ✨ PAGE TRANSITIONS SYSTEM
   ============================================ */

   class PageTransitions {
    constructor(options = {}) {
        this.options = {
            transitionDuration: 600,
            transitionType: 'fade-slide', // 'fade', 'fade-slide', 'zoom', 'flip', 'ripple'
            ...options
        };
        
        this.init();
    }

    init() {
        // Créer l'overlay de transition
        this.createOverlay();
        
        // Animation d'entrée de page
        this.pageEnter();
        
        // Intercepter tous les liens
        this.interceptLinks();
        
        // Gérer le bouton retour du navigateur
        this.handlePopState();
    }

    // ═══════════════════════════════════════
    // 🎭 CRÉATION DE L'OVERLAY
    // ═══════════════════════════════════════
    createOverlay() {
        // Overlay principal
        this.overlay = document.createElement('div');
        this.overlay.className = 'page-transition-overlay';
        
        // Loader animé
        this.loader = document.createElement('div');
        this.loader.className = 'transition-loader';
        this.loader.innerHTML = `
            <div class="loader-spinner"></div>
            <div class="loader-text">Chargement...</div>
        `;
        
        // Effet ripple (cercle qui s'étend)
        this.ripple = document.createElement('div');
        this.ripple.className = 'transition-ripple';
        
        // Ajouter au DOM
        this.overlay.appendChild(this.loader);
        document.body.appendChild(this.overlay);
        document.body.appendChild(this.ripple);
    }

    // ═══════════════════════════════════════
    // 🚀 ANIMATION D'ENTRÉE
    // ═══════════════════════════════════════
    pageEnter() {
        document.body.classList.add('page-entering');
        
        // Animation des éléments au chargement
        requestAnimationFrame(() => {
            document.body.classList.add('page-visible');
            
            // Animer les éléments séquentiellement
            this.animateElements();
        });

        // Retirer la classe après l'animation
        setTimeout(() => {
            document.body.classList.remove('page-entering');
        }, this.options.transitionDuration);
    }

    // ═══════════════════════════════════════
    // 🎬 ANIMATION DES ÉLÉMENTS
    // ═══════════════════════════════════════
    animateElements() {
        const elements = document.querySelectorAll('.animate-on-enter');
        
        elements.forEach((el, index) => {
            el.style.animationDelay = `${index * 100}ms`;
            el.classList.add('animated');
        });

        // Animation spéciale pour la mascotte
        const mascot = document.querySelector('.mascot-image');
        if (mascot) {
            mascot.classList.add('mascot-bounce');
        }

        // Animation pour la bulle de dialogue
        const bubble = document.querySelector('.speech-bubble');
        if (bubble) {
            setTimeout(() => {
                bubble.classList.add('bubble-pop');
            }, 300);
        }
    }

    // ═══════════════════════════════════════
    // 🔗 INTERCEPTION DES LIENS
    // ═══════════════════════════════════════
    interceptLinks() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            
            if (link && this.isInternalLink(link)) {
                e.preventDefault();
                this.navigateTo(link.href, e);
            }
        });
    }

    isInternalLink(link) {
        return (
            link.href &&
            !link.hasAttribute('target') &&
            !link.href.startsWith('mailto:') &&
            !link.href.startsWith('tel:') &&
            !link.href.includes('#') &&
            link.href.includes(window.location.origin) ||
            link.href.startsWith('.') ||
            link.href.endsWith('.html')
        );
    }

    // ═══════════════════════════════════════
    // 🚪 NAVIGATION AVEC TRANSITION
    // ═══════════════════════════════════════
    async navigateTo(url, event = null) {
        // Position du clic pour l'effet ripple
        if (event && this.options.transitionType === 'ripple') {
            this.setRipplePosition(event);
        }

        // Démarrer la transition de sortie
        await this.pageExit();
        
        // Naviguer vers la nouvelle page
        window.location.href = url;
    }

    setRipplePosition(event) {
        const x = event.clientX || window.innerWidth / 2;
        const y = event.clientY || window.innerHeight / 2;
        
        this.ripple.style.left = `${x}px`;
        this.ripple.style.top = `${y}px`;
    }

    // ═══════════════════════════════════════
    // 👋 ANIMATION DE SORTIE
    // ═══════════════════════════════════════
    pageExit() {
        return new Promise((resolve) => {
            document.body.classList.add('page-exiting');
            
            // Activer l'overlay selon le type de transition
            switch (this.options.transitionType) {
                case 'ripple':
                    this.ripple.classList.add('active');
                    break;
                case 'zoom':
                    this.overlay.classList.add('active', 'zoom-effect');
                    break;
                case 'flip':
                    document.body.classList.add('flip-exit');
                    break;
                default:
                    this.overlay.classList.add('active');
            }

            setTimeout(resolve, this.options.transitionDuration);
        });
    }

    // ═══════════════════════════════════════
    // ⏪ GESTION DU BOUTON RETOUR
    // ═══════════════════════════════════════
    handlePopState() {
        window.addEventListener('popstate', () => {
            this.pageExit().then(() => {
                window.location.reload();
            });
        });
    }
}

/* ============================================
   🎯 EFFETS SPÉCIAUX SUPPLÉMENTAIRES
   ============================================ */

class SpecialEffects {
    constructor() {
        this.init();
    }

    init() {
        this.addParticles();
        this.addMouseTrail();
        this.addInputEffects();
        this.addButtonEffects();
        this.addScrollReveal();
    }

    // ═══════════════════════════════════════
    // ✨ PARTICULES FLOTTANTES
    // ═══════════════════════════════════════
    addParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles-container';
        document.body.appendChild(particlesContainer);

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                left: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 5}s;
                animation-duration: ${5 + Math.random() * 10}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }

    // ═══════════════════════════════════════
    // 🖱️ TRAIL DE SOURIS
    // ═══════════════════════════════════════
    addMouseTrail() {
        const trail = [];
        const trailLength = 10;

        for (let i = 0; i < trailLength; i++) {
            const dot = document.createElement('div');
            dot.className = 'mouse-trail-dot';
            dot.style.opacity = (trailLength - i) / trailLength * 0.5;
            dot.style.transform = `scale(${(trailLength - i) / trailLength})`;
            document.body.appendChild(dot);
            trail.push(dot);
        }

        let mouseX = 0, mouseY = 0;
        let positions = Array(trailLength).fill({ x: 0, y: 0 });

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animateTrail = () => {
            positions.unshift({ x: mouseX, y: mouseY });
            positions = positions.slice(0, trailLength);

            trail.forEach((dot, index) => {
                const pos = positions[index] || positions[positions.length - 1];
                dot.style.left = `${pos.x}px`;
                dot.style.top = `${pos.y}px`;
            });

            requestAnimationFrame(animateTrail);
        };

        animateTrail();
    }

    // ═══════════════════════════════════════
    // ⌨️ EFFETS SUR LES INPUTS
    // ═══════════════════════════════════════
    addInputEffects() {
        const inputs = document.querySelectorAll('input');

        inputs.forEach(input => {
            // Effet de label flottant
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('input-focused');
                this.createRipple(input.parentElement);
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('input-focused');
                }
            });

            // Validation en temps réel
            input.addEventListener('input', () => {
                if (input.checkValidity() && input.value) {
                    input.classList.add('valid');
                    input.classList.remove('invalid');
                } else if (input.value) {
                    input.classList.add('invalid');
                    input.classList.remove('valid');
                }
            });
        });
    }

    // ═══════════════════════════════════════
    // 🔘 EFFETS SUR LES BOUTONS
    // ═══════════════════════════════════════
    addButtonEffects() {
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createButtonRipple(e, button);
            });

            button.addEventListener('mouseenter', () => {
                button.classList.add('btn-hover');
            });

            button.addEventListener('mouseleave', () => {
                button.classList.remove('btn-hover');
            });
        });
    }

    createButtonRipple(e, button) {
        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    createRipple(element) {
        const ripple = document.createElement('span');
        ripple.className = 'input-ripple';
        element.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    }

    // ═══════════════════════════════════════
    // 📜 SCROLL REVEAL
    // ═══════════════════════════════════════
    addScrollReveal() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }
}

/* ============================================
   🎭 ANIMATIONS DE LA MASCOTTE
   ============================================ */

class MascotAnimations {
    constructor() {
        this.mascot = document.querySelector('.mascot-image');
        this.bubble = document.querySelector('.speech-bubble');
        
        if (this.mascot) {
            this.init();
        }
    }

    init() {
        this.addInteractivity();
        this.addExpressions();
        this.addTypingEffect();
    }

    // ═══════════════════════════════════════
    // 🖱️ INTERACTIVITÉ
    // ═══════════════════════════════════════
    addInteractivity() {
        // Réaction au hover
        this.mascot.addEventListener('mouseenter', () => {
            this.mascot.classList.add('mascot-excited');
            this.showMessage('😊 Tu veux me dire bonjour ?');
        });

        this.mascot.addEventListener('mouseleave', () => {
            this.mascot.classList.remove('mascot-excited');
            this.resetMessage();
        });

        // Réaction au clic
        this.mascot.addEventListener('click', () => {
            this.mascot.classList.add('mascot-jump');
            this.showMessage('🎉 Woohoo ! Tu m\'as cliqué !');
            
            setTimeout(() => {
                this.mascot.classList.remove('mascot-jump');
                this.resetMessage();
            }, 1000);
        });

        // Suivre le curseur avec les yeux (optionnel)
        document.addEventListener('mousemove', (e) => {
            this.followCursor(e);
        });
    }

    followCursor(e) {
        const rect = this.mascot.getBoundingClientRect();
        const mascotCenterX = rect.left + rect.width / 2;
        const mascotCenterY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - mascotCenterY, e.clientX - mascotCenterX);
        const distance = Math.min(5, Math.hypot(e.clientX - mascotCenterX, e.clientY - mascotCenterY) / 50);
        
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;
        
        this.mascot.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

    // ═══════════════════════════════════════
    // 💬 MESSAGES DYNAMIQUES
    // ═══════════════════════════════════════
    showMessage(text) {
        if (this.bubble) {
            this.tempMessage = this.bubble.innerHTML;
            
            const messageEl = this.bubble.querySelector('p');
            if (messageEl) {
                messageEl.textContent = text;
            }
        }
    }

    resetMessage() {
        if (this.bubble && this.tempMessage) {
            setTimeout(() => {
                this.bubble.innerHTML = this.tempMessage;
            }, 500);
        }
    }

    // ═══════════════════════════════════════
    // 😀 EXPRESSIONS
    // ═══════════════════════════════════════
    addExpressions() {
        const inputs = document.querySelectorAll('input');
        
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                this.mascot.classList.add('mascot-attentive');
            });

            input.addEventListener('blur', () => {
                this.mascot.classList.remove('mascot-attentive');
            });

            // Réaction à la saisie
            input.addEventListener('input', () => {
                this.mascot.classList.add('mascot-typing');
                
                clearTimeout(this.typingTimeout);
                this.typingTimeout = setTimeout(() => {
                    this.mascot.classList.remove('mascot-typing');
                }, 500);
            });
        });
    }

    // ═══════════════════════════════════════
    // ⌨️ EFFET DE FRAPPE
    // ═══════════════════════════════════════
    addTypingEffect() {
        const textElement = this.bubble?.querySelector('p');
        if (!textElement) return;

        const originalText = textElement.textContent;
        textElement.textContent = '';
        textElement.classList.add('typing-text');

        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < originalText.length) {
                textElement.textContent += originalText.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typeInterval);
                textElement.classList.remove('typing-text');
            }
        }, 30);
    }
}

/* ============================================
   🎬 INITIALISATION
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialiser les transitions de page
    window.pageTransitions = new PageTransitions({
        transitionDuration: 600,
        transitionType: 'flip' // Options: 'fade', 'fade-slide', 'zoom', 'flip', 'ripple'
    });

    // Initialiser les effets spéciaux
    window.specialEffects = new SpecialEffects();

    // Initialiser les animations de mascotte
    window.mascotAnimations = new MascotAnimations();

    console.log('✨ Transitions et effets initialisés !');
});

/* ============================================
   🔧 UTILITAIRES
   ============================================ */

// Fonction pour changer le type de transition
function setTransitionType(type) {
    if (window.pageTransitions) {
        window.pageTransitions.options.transitionType = type;
    }
}

// Fonction pour naviguer avec transition
function navigateTo(url) {
    if (window.pageTransitions) {
        window.pageTransitions.navigateTo(url);
    } else {
        window.location.href = url;
    }
}

// Preload des pages pour des transitions plus rapides
function preloadPage(url) {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
}

// Précharger les autres pages
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a[href$=".html"]');
    links.forEach(link => preloadPage(link.href));
});