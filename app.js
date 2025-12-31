/* ============================================
   ROMANTIC NEW YEAR 2026 - APPLICATION LOGIC
   ============================================ */

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Create floating decorations
    createFloatingHearts();
    createSparkles();
    createRosePetals();
    createHeartsRain();

    // Initialize page functionality
    initializeNavigation();
    initializeFireworks('fireworksCanvas');
    initializeFireworks('finalFireworks');
    initializeQuoteRotation();
    initializeScrollAnimations();
    initializeMusicControl();
    initializeLoveButton();

    // Set initial page
    showPage('landing');
}

// ==================== PAGE NAVIGATION ====================

let currentPage = 'landing';
const pages = ['landing', 'quotes', 'memories', 'promises', 'message', 'final'];

function initializeNavigation() {
    // Nav dots
    document.querySelectorAll('.nav-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const targetPage = dot.dataset.page;
            showPage(targetPage);
        });
    });

    // Next page buttons
    document.querySelectorAll('.next-page').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetPage = btn.dataset.target;
            showPage(targetPage);
        });
    });

    // Enter button on landing
    const enterBtn = document.getElementById('enterBtn');
    if (enterBtn) {
        enterBtn.addEventListener('click', () => {
            showPage('quotes');
            // Try to play music on user interaction
            playBackgroundMusic();
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const currentIndex = pages.indexOf(currentPage);
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            if (currentIndex < pages.length - 1) {
                showPage(pages[currentIndex + 1]);
            }
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            if (currentIndex > 0) {
                showPage(pages[currentIndex - 1]);
            }
        }
    });
}

function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageName;

        // Update nav dots
        document.querySelectorAll('.nav-dot').forEach(dot => {
            dot.classList.remove('active');
            if (dot.dataset.page === pageName) {
                dot.classList.add('active');
            }
        });

        // Trigger page-specific animations
        triggerPageAnimations(pageName);

        // Scroll to top of page content
        targetPage.scrollTo(0, 0);
    }
}

function triggerPageAnimations(pageName) {
    switch (pageName) {
        case 'memories':
            animateTimelineItems();
            break;
        case 'promises':
            animatePromiseCards();
            break;
        case 'message':
            animateLetterParagraphs();
            break;
        case 'final':
            startFinalPageEffects();
            break;
    }
}

// ==================== FLOATING HEARTS ====================

function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    if (!container) return;

    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘'];
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            createSingleHeart(container, hearts);
        }, i * 1000);
    }

    // Continue creating hearts
    setInterval(() => {
        createSingleHeart(container, hearts);
    }, 3000);
}

function createSingleHeart(container, hearts) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (10 + Math.random() * 10) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heart.style.fontSize = (1 + Math.random() * 1.5) + 'rem';

    container.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 20000);
}

// ==================== SPARKLES ====================

function createSparkles() {
    const container = document.getElementById('sparkles');
    if (!container) return;

    const sparkleCount = 30;

    for (let i = 0; i < sparkleCount; i++) {
        createSingleSparkle(container);
    }

    // Continue creating sparkles
    setInterval(() => {
        createSingleSparkle(container);
    }, 500);
}

function createSingleSparkle(container) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.animationDelay = Math.random() * 2 + 's';

    container.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 4000);
}

// ==================== ROSE PETALS ====================

function createRosePetals() {
    const container = document.getElementById('rosePetals');
    if (!container) return;

    const petals = ['🌹', '🌸', '🌺', '💮', '🏵️'];

    setInterval(() => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = petals[Math.floor(Math.random() * petals.length)];
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (8 + Math.random() * 5) + 's';

        container.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 15000);
    }, 800);
}

// ==================== HEARTS RAIN (Final Page) ====================

function createHeartsRain() {
    const container = document.getElementById('heartsRain');
    if (!container) return;

    const hearts = ['❤️', '💕', '💖', '💗', '💓'];

    setInterval(() => {
        if (currentPage === 'final') {
            for (let i = 0; i < 3; i++) {
                const heart = document.createElement('div');
                heart.className = 'floating-heart';
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = Math.random() * 100 + '%';
                heart.style.animationDuration = (5 + Math.random() * 5) + 's';
                heart.style.fontSize = (1.5 + Math.random() * 2) + 'rem';

                container.appendChild(heart);

                setTimeout(() => {
                    heart.remove();
                }, 10000);
            }
        }
    }, 500);
}

// ==================== FIREWORKS ANIMATION ====================

function initializeFireworks(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let fireworks = [];
    let particles = [];
    let animationId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Firework {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height;
            this.targetY = Math.random() * canvas.height * 0.5;
            this.speed = 3 + Math.random() * 3;
            this.angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.5;
            this.vx = Math.cos(this.angle) * this.speed;
            this.vy = Math.sin(this.angle) * this.speed;
            this.trail = [];
            this.exploded = false;
            this.color = `hsl(${Math.random() * 60 + 330}, 100%, 60%)`; // Pink to red hues
        }

        update() {
            this.trail.push({ x: this.x, y: this.y });
            if (this.trail.length > 10) this.trail.shift();

            this.x += this.vx;
            this.y += this.vy;
            this.vy += 0.03; // Gravity

            if (this.y <= this.targetY || this.vy >= 0) {
                this.explode();
            }
        }

        explode() {
            this.exploded = true;
            const particleCount = 50 + Math.random() * 50;
            const colors = [
                '#FF6B8A', '#FFB6C1', '#FFD700', '#E63946', '#FF69B4'
            ];

            for (let i = 0; i < particleCount; i++) {
                const angle = (Math.PI * 2 * i) / particleCount;
                const speed = 2 + Math.random() * 4;
                particles.push(new Particle(
                    this.x, this.y,
                    Math.cos(angle) * speed,
                    Math.sin(angle) * speed,
                    colors[Math.floor(Math.random() * colors.length)]
                ));
            }
        }

        draw() {
            // Draw trail
            ctx.beginPath();
            ctx.moveTo(this.trail[0]?.x || this.x, this.trail[0]?.y || this.y);
            for (let point of this.trail) {
                ctx.lineTo(point.x, point.y);
            }
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 2;
            ctx.stroke();

            // Draw firework head
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    class Particle {
        constructor(x, y, vx, vy, color) {
            this.x = x;
            this.y = y;
            this.vx = vx;
            this.vy = vy;
            this.color = color;
            this.alpha = 1;
            this.decay = 0.015 + Math.random() * 0.01;
            this.size = 2 + Math.random() * 2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += 0.05; // Gravity
            this.vx *= 0.98; // Friction
            this.vy *= 0.98;
            this.alpha -= this.decay;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.restore();
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(10, 22, 40, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add new fireworks randomly
        if (Math.random() < 0.03) {
            fireworks.push(new Firework());
        }

        // Update and draw fireworks
        fireworks = fireworks.filter(fw => !fw.exploded);
        fireworks.forEach(fw => {
            fw.update();
            fw.draw();
        });

        // Update and draw particles
        particles = particles.filter(p => p.alpha > 0);
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        animationId = requestAnimationFrame(animate);
    }

    animate();
}

// ==================== QUOTE ROTATION ====================

function initializeQuoteRotation() {
    const quotes = document.querySelectorAll('.quote-card');
    const dots = document.querySelectorAll('.quote-dot');
    let currentQuote = 0;

    if (quotes.length === 0) return;

    function showQuote(index) {
        quotes.forEach((q, i) => {
            q.classList.remove('active');
            if (i === index) q.classList.add('active');
        });

        dots.forEach((d, i) => {
            d.classList.remove('active');
            if (i === index) d.classList.add('active');
        });

        currentQuote = index;
    }

    // Click on dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showQuote(index));
    });

    // Auto-rotate quotes
    setInterval(() => {
        if (currentPage === 'quotes') {
            const nextQuote = (currentQuote + 1) % quotes.length;
            showQuote(nextQuote);
        }
    }, 5000);
}

// ==================== SCROLL ANIMATIONS ====================

function initializeScrollAnimations() {
    // For memories timeline
    const memoriesPage = document.getElementById('page-memories');
    if (memoriesPage) {
        memoriesPage.addEventListener('scroll', () => {
            animateTimelineItems();
        });
    }

    // For message paragraphs
    const messagePage = document.getElementById('page-message');
    if (messagePage) {
        messagePage.addEventListener('scroll', () => {
            animateLetterParagraphs();
        });
    }
}

function animateTimelineItems() {
    const items = document.querySelectorAll('.timeline-item');
    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
        }, index * 200);
    });
}

function animatePromiseCards() {
    const cards = document.querySelectorAll('.promise-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
            // Create heart burst effect
            createHeartBurst(card);
        }, index * 200);
    });
}

function createHeartBurst(element) {
    const hearts = element.querySelector('.promise-hearts');
    if (!hearts) return;

    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('span');
        heart.textContent = '❤️';
        heart.style.position = 'absolute';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.transform = 'translate(-50%, -50%)';
        heart.style.fontSize = '1rem';
        heart.style.opacity = '1';
        heart.style.animation = `floatUp 2s ease-out forwards`;
        heart.style.animationDelay = `${i * 0.1}s`;

        hearts.appendChild(heart);

        setTimeout(() => heart.remove(), 2000);
    }
}

function animateLetterParagraphs() {
    const paragraphs = document.querySelectorAll('.letter-paragraph.fade-up');
    paragraphs.forEach((p, index) => {
        setTimeout(() => {
            p.classList.add('visible');
        }, index * 300);
    });
}

// ==================== MUSIC CONTROL ====================

let isMusicVisible = true;
const bgMusic = document.getElementById('bgMusic');
const musicEmbed = document.getElementById('musicEmbed');

function initializeMusicControl() {
    const musicBtn = document.getElementById('musicBtn');

    if (musicBtn) {
        musicBtn.addEventListener('click', toggleMusic);
    }
}

function toggleMusic() {
    const musicBtn = document.getElementById('musicBtn');

    if (isMusicVisible) {
        // Hide the music player
        if (musicEmbed) {
            musicEmbed.classList.add('hidden');
        }
        musicBtn.classList.add('muted');
        isMusicVisible = false;
    } else {
        // Show the music player
        if (musicEmbed) {
            musicEmbed.classList.remove('hidden');
        }
        musicBtn.classList.remove('muted');
        isMusicVisible = true;
    }
}

function playBackgroundMusic() {
    // Music is handled by JioSaavn iframe embed
    // This function kept for compatibility if local audio is used
    if (bgMusic && bgMusic.src) {
        bgMusic.volume = 0.5;
        bgMusic.play().then(() => {
            document.getElementById('musicBtn')?.classList.remove('muted');
        }).catch(err => {
            console.log('Music autoplay blocked. User interaction required.');
        });
    }
}

function pauseBackgroundMusic() {
    if (bgMusic) {
        bgMusic.pause();
    }
}

// ==================== LOVE BUTTON & HEART EXPLOSION ====================

function initializeLoveButton() {
    const loveBtn = document.getElementById('loveBtn');

    if (loveBtn) {
        loveBtn.addEventListener('click', triggerHeartExplosion);
    }
}

function triggerHeartExplosion() {
    const container = document.getElementById('heartExplosion');
    if (!container) return;

    container.classList.add('active');

    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞', '💟', '❣️'];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Create explosion hearts
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'explosion-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

            const angle = Math.random() * Math.PI * 2;
            const distance = 200 + Math.random() * 400;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            heart.style.left = centerX + 'px';
            heart.style.top = centerY + 'px';
            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');
            heart.style.fontSize = (1.5 + Math.random() * 2) + 'rem';

            container.appendChild(heart);

            setTimeout(() => heart.remove(), 2000);
        }, i * 20);
    }

    // Add "I Love You Too" message
    setTimeout(() => {
        showLoveMessage();
    }, 1000);

    // Reset container
    setTimeout(() => {
        container.classList.remove('active');
    }, 4000);
}

function showLoveMessage() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-family: 'Great Vibes', cursive;
        font-size: 4rem;
        color: #FFD700;
        text-shadow: 0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.6);
        z-index: 200;
        opacity: 0;
        animation: fadeInScale 1s ease forwards, fadeOut 1s ease forwards 3s;
        text-align: center;
        white-space: nowrap;
    `;
    message.textContent = '💖 Forever Yours 💖';
    document.body.appendChild(message);

    setTimeout(() => message.remove(), 5000);
}

function startFinalPageEffects() {
    // Extra sparkles for final page
    const sparkles = document.getElementById('sparkles');
    if (sparkles) {
        for (let i = 0; i < 20; i++) {
            createSingleSparkle(sparkles);
        }
    }
}

// ==================== UTILITY FUNCTIONS ====================

// Add CSS for fadeOut animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Prevent context menu on love button (to prevent accidental right-clicks)
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.love-btn')) {
        e.preventDefault();
    }
});

// Add touch support for mobile
document.addEventListener('touchstart', () => { }, { passive: true });

// Console love message for any curious developers 💕
console.log('%c💕 Made with Love 💕', 'font-size: 24px; color: #FF6B8A;');
console.log('%cHappy New Year 2026! May your love story be as magical as this website.', 'font-size: 14px; color: #FFD700;');
