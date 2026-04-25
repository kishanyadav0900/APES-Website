document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        mobileMenuToggle.classList.toggle('toggle');
    });

    // Close menu when link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                mobileMenuToggle.classList.remove('toggle');
            }
        });
    });

    // 2. Sticky Header
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animation using Intersection Observer
    const reveals = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // 4. Number Counters Animation
    const statsSection = document.querySelector('.hero-stats');
    const counters = document.querySelectorAll('.stat-number');
    let started = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // ms
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    // special formatting logic if needed, e.g. for 3000 -> 3,000
                    counter.innerText = target.toLocaleString();
                }
            };
            updateCounter();
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                startCounters();
                started = true;
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // 5. Card Hover Glow Effect
    const cards = document.querySelectorAll('.premium-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 6. FAQ Accordion
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Close other open items
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // 7. Inject Meetup Gallery Images
    const meetupImages = [
        "1111.png", "11117.jpg", "1112.png", "1114.png", "1115.png",
        "1116.jpg", "11167.jpg", "1118.jpg", "113.png", "46564.jpg",
        "7567.jpg", "77tb.png", "9889.jpg", "98997.png", "kjgugiugiuif.png"
    ];
    // Images that need orientation correction
    const rotationFixes = {
        "11117.jpg": "rotate-180",
        "113.png": "rotate-minus90",
        "46564.jpg": "rotate-minus90"
    };
    const cities = ["Jaipur", "Mumbai", "Ahmedabad"];
    const galleryContainer = document.getElementById('meetup-gallery');
    
    if (galleryContainer) {
        let galleryHTML = '';
        meetupImages.forEach((imgName, index) => {
            // Randomly select a city from the list
            const randomCity = cities[Math.floor(Math.random() * cities.length)];
            const imgUrl = `assets/Meetups Compressed pics/${imgName}`;
            const rotateClass = rotationFixes[imgName] ? ` ${rotationFixes[imgName]}` : '';
            
            galleryHTML += `
                <div class="meetup-card">
                    <img src="${imgUrl}" alt="APEs Meetup in ${randomCity}" class="meetup-img${rotateClass}" loading="lazy">
                    <span class="city-label">${randomCity}</span>
                </div>
            `;
        });
        galleryContainer.innerHTML = galleryHTML;
    }

    // 8. Handle Form Submission (Prevent Default for Demo)
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Subscribed!";
            btn.style.backgroundColor = "#22c55e"; // Green success color
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "";
                newsletterForm.reset();
            }, 3000);
        });
    }

    // 9. Continuous Auto-Scroll for Mobile (meetup gallery + events carousel)
    const setupContinuousAutoScroll = (containerSelector) => {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        const initAutoScroll = () => {
            // Only on mobile
            if (window.innerWidth > 768) {
                container.classList.remove('auto-scroll');
                const existingTrack = container.querySelector('.auto-scroll-track');
                if (existingTrack) {
                    const originalItems = existingTrack.querySelectorAll('[data-original="true"]');
                    originalItems.forEach(item => container.appendChild(item));
                    existingTrack.remove();
                }
                return;
            }

            // Already initialized
            if (container.querySelector('.auto-scroll-track')) return;

            const children = Array.from(container.children);
            if (children.length === 0) return;

            // Create track wrapper
            const track = document.createElement('div');
            track.className = 'auto-scroll-track';

            // Move original items into track
            children.forEach(child => {
                child.setAttribute('data-original', 'true');
                track.appendChild(child);
            });

            // Clone all items for seamless loop
            children.forEach(child => {
                const clone = child.cloneNode(true);
                clone.removeAttribute('data-original');
                track.appendChild(clone);
            });

            container.appendChild(track);
            container.classList.add('auto-scroll');

            // Pause on touch
            track.addEventListener('touchstart', () => {
                track.style.animationPlayState = 'paused';
            }, { passive: true });

            track.addEventListener('touchend', () => {
                setTimeout(() => {
                    track.style.animationPlayState = 'running';
                }, 2000);
            });
        };

        initAutoScroll();
        window.addEventListener('resize', () => {
            clearTimeout(container._resizeTimer);
            container._resizeTimer = setTimeout(initAutoScroll, 300);
        });
    };

    // Initialize continuous auto-scroll for meetup images and events carousel
    setupContinuousAutoScroll('.meetup-gallery');
    setupContinuousAutoScroll('.events-carousel');

    // 10. Card-by-card auto-scroll for speakers & stories
    const setupCardAutoScroll = (selector) => {
        const containers = document.querySelectorAll(selector);
        
        containers.forEach(container => {
            let scrollInterval;
            
            const startScroll = () => {
                if (window.innerWidth <= 768 && container.scrollWidth > container.clientWidth) {
                    scrollInterval = setInterval(() => {
                        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
                            container.scrollTo({ left: 0, behavior: 'smooth' });
                        } else {
                            const firstCard = container.firstElementChild;
                            const style = window.getComputedStyle(container);
                            const gap = parseFloat(style.gap) || 0;
                            container.scrollBy({ left: firstCard.offsetWidth + gap, behavior: 'smooth' }); 
                        }
                    }, 3000);
                }
            };

            const stopScroll = () => {
                clearInterval(scrollInterval);
            };

            startScroll();

            container.addEventListener('touchstart', stopScroll, {passive: true});
            container.addEventListener('touchend', () => { 
                stopScroll();
                setTimeout(startScroll, 4000); 
            });
            container.addEventListener('mouseenter', stopScroll);
            container.addEventListener('mouseleave', startScroll);
            
            window.addEventListener('resize', () => {
                stopScroll();
                startScroll();
            });
        });
    };

    setupCardAutoScroll('.speakers .grid-cards');
    setupCardAutoScroll('.stories .grid-cards');

});
