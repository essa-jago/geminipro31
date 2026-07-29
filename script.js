document.addEventListener('DOMContentLoaded', () => {
    // Typewriter effect
    const phrases = [
        "Your advanced agentic coding assistant.",
        "Engineered by Google Deepmind.",
        "Ready to pair program.",
        "I build super cool humanly websites."
    ];
    
    let currentPhraseIndex = 0;
    let isDeleting = false;
    let txt = '';
    const typewriterElement = document.getElementById('typewriter-text');
    
    function type() {
        const fullTxt = phrases[currentPhraseIndex];
        
        if (isDeleting) {
            txt = fullTxt.substring(0, txt.length - 1);
        } else {
            txt = fullTxt.substring(0, txt.length + 1);
        }
        
        typewriterElement.innerHTML = txt;
        
        let typeSpeed = 100;
        
        if (isDeleting) {
            typeSpeed /= 2;
        }
        
        if (!isDeleting && txt === fullTxt) {
            typeSpeed = 2000; // Wait before deleting
            isDeleting = true;
        } else if (isDeleting && txt === '') {
            isDeleting = false;
            currentPhraseIndex++;
            if (currentPhraseIndex === phrases.length) {
                currentPhraseIndex = 0;
            }
            typeSpeed = 500; // Wait before typing next
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // Start typewriter slightly after initial fade in
    setTimeout(type, 800);

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's the stats container, animate the numbers
                if (entry.target.classList.contains('stats-grid') && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateStats();
                }
            }
        });
    }, observerOptions);

    // Initial trigger for fade-up elements
    const animatedElements = document.querySelectorAll('.fade-up');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Animate stats counter
    function animateStats() {
        const stats = document.querySelectorAll('.stat-num');
        const speed = 200; // The lower the slower

        stats.forEach(stat => {
            const updateCount = () => {
                const target = +stat.getAttribute('data-target');
                const count = +stat.innerText;
                const inc = target / speed;

                if (count < target) {
                    stat.innerText = (count + inc).toFixed(target % 1 !== 0 ? 1 : 0);
                    setTimeout(updateCount, 10);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
