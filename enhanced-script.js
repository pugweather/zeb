// Enhanced JavaScript for Dark Ambient Aesthetic

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fas fa-bars text-2xl';
            } else {
                icon.className = 'fas fa-times text-2xl';
            }
        });
    }

    // Create Floating Particles
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    // Intersection Observer for fade-in animations - only key elements
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Only observe section headers - not every card
    document.querySelectorAll('.section-header').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(15px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Parallax Effect on Hero Section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Add hover sound effect placeholder (optional)
    const interactiveElements = document.querySelectorAll('.glass-card, .btn-primary, .btn-secondary');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            // Placeholder for sound effects
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });

    // Form Validation (for contact page)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('border-red-500');
                    
                    setTimeout(() => {
                        input.classList.remove('border-red-500');
                    }, 2000);
                }
            });

            if (isValid) {
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'fixed top-4 right-4 bg-cyan-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
                successMsg.innerHTML = '<i class="fas fa-check-circle mr-2"></i>Message sent successfully!';
                document.body.appendChild(successMsg);

                setTimeout(() => {
                    successMsg.remove();
                }, 3000);

                form.reset();
            }
        });
    });

    // Audio Visualizer (placeholder for beats page)
    const audioPlayers = document.querySelectorAll('.audio-player');
    audioPlayers.forEach(player => {
        const playBtn = player.querySelector('.play-btn');
        if (playBtn) {
            playBtn.addEventListener('click', function() {
                const icon = this.querySelector('i');
                if (icon.classList.contains('fa-play')) {
                    icon.classList.remove('fa-play');
                    icon.classList.add('fa-pause');
                } else {
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                }
            });
        }
    });

    // Dynamic Grid Layout Adjustment
    const adjustGridLayout = () => {
        const grids = document.querySelectorAll('.grid-container');
        grids.forEach(grid => {
            const items = grid.children.length;
            if (items % 3 === 2) {
                grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
            }
        });
    };

    adjustGridLayout();
    window.addEventListener('resize', adjustGridLayout);

    // Add loading state to buttons
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.disabled) {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="loading mr-2"></i>Sending...';
                this.disabled = true;

                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, 2000);
            }
        });
    });

    // Lazy Load Images (if any)
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Video Slider Functionality
    const videoSlider = document.getElementById('videoSlider');
    if (videoSlider) {
        const slides = videoSlider.querySelectorAll('.video-slide');
        const dots = document.querySelectorAll('.slider-dots .dot');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        let currentSlide = 0;
        let isAnimating = false;

        function showSlide(index) {
            if (isAnimating) return;
            isAnimating = true;

            const oldSlide = currentSlide;
            
            // Wrap around if needed
            if (index >= slides.length) {
                currentSlide = 0;
            } else if (index < 0) {
                currentSlide = slides.length - 1;
            } else {
                currentSlide = index;
            }

            // Don't animate if same slide
            if (oldSlide === currentSlide) {
                isAnimating = false;
                return;
            }
            
            // Remove all animation classes
            slides.forEach(slide => {
                slide.classList.remove('fade-out', 'fade-in');
            });

            // Fade out current slide
            slides[oldSlide].classList.add('fade-out');

            // Show and fade in new slide
            setTimeout(() => {
                slides[oldSlide].classList.remove('active');
                slides[currentSlide].classList.add('active');
                slides[currentSlide].classList.add('fade-in');

                // Update dots
                dots.forEach(dot => dot.classList.remove('active'));
                dots[currentSlide].classList.add('active');

                // Reset animation lock
                setTimeout(() => {
                    isAnimating = false;
                }, 400);
            }, 200);
        }

        // Next button
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
            });
        }

        // Previous button
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
            });
        }

        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                showSlide(currentSlide - 1);
            } else if (e.key === 'ArrowRight') {
                showSlide(currentSlide + 1);
            }
        });

        // Auto-play (optional - uncomment if desired)
        // setInterval(() => {
        //     showSlide(currentSlide + 1);
        // }, 8000);
    }

    // Blog Search and Filter Functionality
    const blogSearch = document.getElementById('blog-search');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const blogPosts = document.querySelectorAll('.blog-post-card');

    if (blogSearch && categoryBtns.length > 0) {
        let currentCategory = 'all';

        // Search functionality
        blogSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            filterPosts(searchTerm, currentCategory);
        });

        // Category filter functionality
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                categoryBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'rgba(0, 0, 0, 0.4)';
                    b.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    b.style.color = 'var(--text-secondary)';
                });
                
                btn.classList.add('active');
                btn.style.background = 'rgba(0, 229, 204, 0.15)';
                btn.style.borderColor = 'var(--accent-cyan)';
                btn.style.color = 'var(--accent-cyan)';

                currentCategory = btn.dataset.category;
                const searchTerm = blogSearch.value.toLowerCase();
                filterPosts(searchTerm, currentCategory);
            });
        });

        function filterPosts(searchTerm, category) {
            blogPosts.forEach(post => {
                const title = post.querySelector('h3').textContent.toLowerCase();
                const description = post.querySelector('p').textContent.toLowerCase();
                const postCategory = post.dataset.category || 'all';

                const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
                const matchesCategory = category === 'all' || postCategory === category;

                if (matchesSearch && matchesCategory) {
                    post.classList.remove('hidden');
                    post.style.display = 'block';
                } else {
                    post.classList.add('hidden');
                    setTimeout(() => {
                        if (post.classList.contains('hidden')) {
                            post.style.display = 'none';
                        }
                    }, 400);
                }
            });
        }
    }

    // Kit Search and Filter Functionality
    const kitSearch = document.getElementById('kit-search');
    const kitCategoryBtns = document.querySelectorAll('.category-btn[data-category]');
    const kitCards = document.querySelectorAll('.kit-card');

    if (kitSearch && kitCategoryBtns.length > 0) {
        let currentKitCategory = 'all';

        // Kit search functionality
        kitSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            filterKits(searchTerm, currentKitCategory);
        });

        // Kit category filter functionality
        kitCategoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                kitCategoryBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'rgba(255, 255, 255, 0.03)';
                    b.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    b.style.color = 'var(--text-secondary)';
                });
                
                btn.classList.add('active');
                btn.style.background = 'rgba(0, 229, 204, 0.15)';
                btn.style.borderColor = 'var(--accent-cyan)';
                btn.style.color = 'var(--accent-cyan)';

                currentKitCategory = btn.dataset.category;
                const searchTerm = kitSearch ? kitSearch.value.toLowerCase() : '';
                filterKits(searchTerm, currentKitCategory);
            });
        });

        function filterKits(searchTerm, category) {
            kitCards.forEach(kit => {
                const title = kit.querySelector('h3') ? kit.querySelector('h3').textContent.toLowerCase() : '';
                const description = kit.querySelector('p') ? kit.querySelector('p').textContent.toLowerCase() : '';
                const kitCategories = kit.dataset.category ? kit.dataset.category.toLowerCase().split(' ') : ['all'];

                const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
                const matchesCategory = category === 'all' || kitCategories.includes(category);

                if (matchesSearch && matchesCategory) {
                    kit.classList.remove('hidden');
                    kit.style.display = 'block';
                } else {
                    kit.classList.add('hidden');
                    setTimeout(() => {
                        if (kit.classList.contains('hidden')) {
                            kit.style.display = 'none';
                        }
                    }, 400);
                }
            });
        }
    }

    // Console Easter Egg
    console.log('%c🎵 ZEBIVEN - Dark Ambient Production 🎵', 'color: #2dd4bf; font-size: 20px; font-weight: bold;');
    console.log('%cDive into the depths of anxiety-inducing soundscapes', 'color: #6366f1; font-size: 14px;');
    console.log('%cWebsite crafted with dark atmospheric vibes', 'color: #9ca3af; font-size: 12px;');
});

// Page Transition Effect
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease-out';
});

// Add typing effect to headers (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Preload critical resources
const preloadResources = () => {
    const resources = [
        'enhanced-styles.css',
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap'
    ];
    
    resources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = resource.endsWith('.css') ? 'style' : 'font';
        link.href = resource;
        document.head.appendChild(link);
    });
};

preloadResources();
