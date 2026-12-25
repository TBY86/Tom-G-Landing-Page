// ========================================
// PAGE LOAD & SECTION ANIMATIONS
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Reduced initial blank screen to 0.5 seconds
    document.body.style.opacity = '0';
   
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.6s ease-in-out';
        document.body.style.opacity = '1';
    }, 500);
   
    // Enhanced animation functions
    function scaleFromCenter(element, duration = 900) {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.3)';
        element.style.transformOrigin = 'center center';
       
        let start = performance.now();
       
        function animate(currentTime) {
            let elapsed = currentTime - start;
            let progress = Math.min(elapsed / duration, 1);
            let easeOut = 1 - Math.pow(1 - progress, 3);
           
            element.style.opacity = progress;
            element.style.transform = `scale(${0.3 + (0.7 * easeOut)})`;
           
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.style.transform = 'scale(1)';
            }
        }
       
        requestAnimationFrame(animate);
    }
   
    function slideAndScale(element, fromDirection = 'left', duration = 1100) {
        const distance = fromDirection === 'left' ? -80 : 80;
        element.style.opacity = '0';
        element.style.transform = `translateX(${distance}px) scale(0.7)`;
        element.style.transformOrigin = 'center center';
       
        let start = performance.now();
       
        function animate(currentTime) {
            let elapsed = currentTime - start;
            let progress = Math.min(elapsed / duration, 1);
            let easeOut = 1 - Math.pow(1 - progress, 3);
           
            element.style.opacity = easeOut;
            element.style.transform = `translateX(${distance - (distance * easeOut)}px) scale(${0.7 + (0.3 * easeOut)})`;
           
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.style.transform = 'translateX(0) scale(1)';
            }
        }
       
        requestAnimationFrame(animate);
    }
   
    // Intersection Observer for main sections only
    const observerOptions = {
        threshold: 0,
        rootMargin: '0px 0px -50px 0px'
    };
   
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            const element = entry.target;
           
            if (entry.isIntersecting) {
                if (element.classList.contains('tomGriffin')) {
                    scaleFromCenter(element, 1200);
                } else if (element.id === 'webDevelopment') {
                    slideAndScale(element, 'left', 1100);
                } else if (element.id === 'cyberSecurity') {
                    slideAndScale(element, 'right', 1100);
                }
                observer.unobserve(element);
            }
        });
    }, observerOptions);
   
    const sectionsToAnimate = [
        document.querySelector('.tomGriffin'),
        document.querySelector('#webDevelopment'),
        document.querySelector('#cyberSecurity')
    ].filter(el => el !== null);
   
    sectionsToAnimate.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.visibility = 'hidden';
       
        setTimeout(() => {
            element.style.visibility = 'visible';
            observer.observe(element);
        }, 700 + (index * 30));
    });
   
    // List boxes always visible
    const allListBoxes = document.querySelectorAll('.listBox');
    allListBoxes.forEach(box => {
        box.style.opacity = '1';
        box.style.visibility = 'visible';
        box.style.transform = 'none';
    });
   
    // Header and footer fade in
    const fixedElements = [
        document.querySelector('header'),
        document.querySelector('footer')
    ].filter(el => el !== null);
   
    fixedElements.forEach((element, index) => {
        element.style.opacity = '0';
        setTimeout(() => {
            element.style.transition = 'opacity 0.8s ease-out';
            element.style.opacity = '1';
        }, 600 + (index * 200));
    });
   
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const targetPosition = target.offsetTop - 120;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 1000;
                let start = null;
               
                function smoothScroll(currentTime) {
                    if (start === null) start = currentTime;
                    const timeElapsed = currentTime - start;
                    const progress = Math.min(timeElapsed / duration, 1);
                    const ease = progress < 0.5 ?
                        2 * progress * progress :
                        1 - Math.pow(-2 * progress + 2, 3) / 2;
                   
                    window.scrollTo(0, startPosition + distance * ease);
                   
                    if (progress < 1) {
                        requestAnimationFrame(smoothScroll);
                    }
                }
               
                requestAnimationFrame(smoothScroll);
            }
        });
    });
});

// ========================================
// LINK & LISTBOX HOVER EFFECTS
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.style.textDecoration = 'none';
        link.style.transition = 'all 0.3s ease';
        link.style.position = 'relative';
       
        link.addEventListener('mouseenter', function() {
            this.style.textDecoration = 'underline';
            this.style.transform = 'translateY(-1px)';
            this.style.textShadow = '0 2px 4px rgba(0,0,0,0.1)';
        });
       
        link.addEventListener('mouseleave', function() {
            this.style.textDecoration = 'none';
            this.style.transform = 'translateY(0)';
            this.style.textShadow = 'none';
        });
    });
   
    const listBoxes = document.querySelectorAll('.listBox');
    listBoxes.forEach(box => {
        if (box.closest('.scroll-card-link')) {
            box.addEventListener('mouseenter', function() {
                animateHover(this, 'translateY(-6px) scale(1.02)', 220);
            });
            box.addEventListener('mouseleave', function() {
                animateHover(this, 'translateY(0) scale(1)', 220);
            });
        }
    });
   
    function animateHover(element, targetTransform, duration) {
        const start = performance.now();
       
        function animate(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
           
            if (progress < 1) {
                const translateY = targetTransform.includes('-6px') ? -6 * easeOut : 6 * (1 - easeOut);
                const scale = targetTransform.includes('1.02') ? 1 + (0.02 * easeOut) : 1.02 - (0.02 * (1 - easeOut));
               
                element.style.transform = `translateY(${translateY}px) scale(${scale})`;
                requestAnimationFrame(animate);
            } else {
                element.style.transform = targetTransform;
            }
        }
       
        requestAnimationFrame(animate);
    }
});

// ========================================
// MODAL FUNCTIONALITY
// - Resume Modal followed by others
// ========================================

document.addEventListener('DOMContentLoaded', function() {
	const resumeModal = document.getElementById('resumeModal');
	const resumeCloseBtn = document.querySelector('.resume-close-modal');
	const resumeBtn = document.getElementById('resumeBtn');

	if (resumeBtn) {
		resumeBtn.addEventListener('click', function() {
			resumeModal.style.display = 'flex';
			document.body.style.overflow = 'hidden';
		});
	}

	if (resumeCloseBtn) {
		resumeCloseBtn.addEventListener('click', function() {
			resumeModal.style.display = 'none';
			document.body.style.overflow = 'auto';
		});
	}

	window.addEventListener('click', function(event) {
		if (event.target === resumeModal) {
			resumeModal.style.display = 'none';
			document.body.style.overflow = 'auto';
		}
	});

	document.addEventListener('keydown', function(event) {
		if (event.key === 'Escape' && resumeModal.style.display === 'flex') {
			resumeModal.style.display = 'none';
			document.body.style.overflow = 'auto';
		}
	});
});

// ========================================
// OTHER MODAL FUNCTIONALITY
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const hireMeBtn = document.getElementById('hireMeBtn');
    const modal = document.getElementById('contactModal');
    const closeBtn = document.querySelector('.close-modal');
   
    if (hireMeBtn) {
        hireMeBtn.addEventListener('click', function() {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    }
   
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
   
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
   
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// ========================================
// CERTIFICATIONS CAROUSEL - JS ONLY (behavior)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const strip = document.querySelector('.hero-carousel-columns');
    const track = strip && strip.querySelector('.carousel-track');
    if (!track) return;

    const items = Array.from(track.children);

    // Open a certificate large, by mouse, touch or keyboard
    const view = document.createElement('dialog');
    view.className = 'certificate-view';
    view.innerHTML = '<img alt=""><button type="button">Close</button>';
    document.body.append(view);
    view.addEventListener('click', event => {
        if (event.target === view || event.target.tagName === 'BUTTON') view.close();
    });
    track.addEventListener('click', event => {
        const item = event.target.closest('.carousel-item');
        if (!item) return;
        const picture = item.querySelector('img');
        view.querySelector('img').src = picture.src;
        view.querySelector('img').alt = picture.alt;
        view.showModal();
    });

    // People who ask their device for less motion get a strip they scroll themselves
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // A second set, hidden from screen readers and the keyboard, makes the loop seamless
    items.forEach(item => {
        const copy = item.cloneNode(true);
        copy.tabIndex = -1;
        copy.setAttribute('aria-hidden', 'true');
        track.append(copy);
    });

    const pixelsPerSecond = 50;
    let stopped = false;
    let held = false;
    let position = 0;
    let lastTime = 0;

    const pause = document.createElement('button');
    pause.type = 'button';
    pause.className = 'carousel-pause';
    pause.textContent = 'Pause';
    pause.addEventListener('click', () => {
        stopped = !stopped;
        pause.textContent = stopped ? 'Play' : 'Pause';
    });
    strip.after(pause);

    const hold = () => { held = true; };
    const release = () => { held = false; };
    strip.addEventListener('mouseenter', hold);
    strip.addEventListener('mouseleave', release);
    strip.addEventListener('focusin', hold);
    strip.addEventListener('focusout', release);
    strip.addEventListener('touchstart', hold, { passive: true });
    strip.addEventListener('touchend', () => setTimeout(release, 2000));
    strip.addEventListener('touchcancel', release);

    function step(time) {
        const elapsed = Math.min(time - lastTime, 100);
        lastTime = time;
        if (stopped || held || view.open) {
            position = strip.scrollLeft;
        } else {
            // Measured every time, because pictures load late and screens turn
            const oneSet = track.children[items.length].offsetLeft - track.children[0].offsetLeft;
            position += pixelsPerSecond * elapsed / 1000;
            if (oneSet > 0 && position >= oneSet) position -= oneSet;
            strip.scrollLeft = position;
        }
        requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
});

// ========================================
// STICKY BUTTONS VISIBILITY
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const actionButtons = document.querySelector('.action-buttons');
    const hero = document.querySelector('.tomGriffin');

    if (actionButtons && hero) {
        actionButtons.style.opacity = '0';
        actionButtons.style.transition = 'opacity 0.3s ease';
        actionButtons.style.pointerEvents = 'none';

        function checkScroll() {
            const heroBottom = hero.getBoundingClientRect().bottom;
            if (heroBottom < 0) {
                actionButtons.style.opacity = '1';
                actionButtons.style.pointerEvents = 'auto';
            } else {
                actionButtons.style.opacity = '0';
                actionButtons.style.pointerEvents = 'none';
            }
        }

        window.addEventListener('scroll', checkScroll);

        document.querySelectorAll('a[href="#webDevelopment"], a[href="#cyberSecurity"]').forEach(link => {
            link.addEventListener('click', function() {
                setTimeout(() => {
                    actionButtons.style.opacity = '1';
                    actionButtons.style.pointerEvents = 'auto';
                }, 500);
            });
        });
    }
});

// ========================================
// STICKY BUTTONS VISIBILITY - PORTFOLIO
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const actionButtons = document.querySelector('.action-buttons');
    const hero = document.querySelector('.portfolioHero');

    if (actionButtons && hero) {
        actionButtons.style.opacity = '0';
        actionButtons.style.transition = 'opacity 0.3s ease';
        actionButtons.style.pointerEvents = 'none';

        function checkScroll() {
            const heroBottom = hero.getBoundingClientRect().bottom;
            if (heroBottom < 0) {
                actionButtons.style.opacity = '1';
                actionButtons.style.pointerEvents = 'auto';
            } else {
                actionButtons.style.opacity = '0';
                actionButtons.style.pointerEvents = 'none';
            }
        }

        window.addEventListener('scroll', checkScroll);

        document.querySelectorAll('a[href="#webDevelopment"], a[href="#securityProjects"], a[href="#certificationsTrainingEducation"], a[href="#communityInvolvement"]').forEach(link => {
            link.addEventListener('click', function() {
                setTimeout(() => {
                    actionButtons.style.opacity = '1';
                    actionButtons.style.pointerEvents = 'auto';
                }, 500);
            });
        });
    }
});
