// Moved from <script> in index.html

// Menu Data - Nepali, Japanese, Italian
const menuItems = [
    // Nepali
    {
        id: 1,
        name: "Buff Momo",
        category: "nepali",
        price: "Rs. 320",
        description: "Juicy steamed dumplings filled with seasoned buffalo meat, served with spicy tomato chutney.",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
        rating: 4.9,
        flag: "🇳🇵"
    },
    {
        id: 2,
        name: "Dal Bhat Tarkari",
        category: "nepali",
        price: "Rs. 450",
        description: "Traditional Nepali thali with steamed rice, lentil soup, seasonal vegetables, pickles, and papad.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80",
        rating: 4.8,
        flag: "🇳🇵"
    },
    {
        id: 3,
        name: "Chicken Sekuwa",
        category: "nepali",
        price: "Rs. 380",
        description: "Tender grilled chicken marinated in Nepali spices, served with beaten rice and chutney.",
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80",
        rating: 4.7,
        flag: "🇳🇵"
    },
    {
        id: 4,
        name: "Newari Khaja Set",
        category: "nepali",
        price: "Rs. 520",
        description: "Authentic Newari feast featuring bara, choila, egg, beans, and a selection of traditional sides.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
        rating: 4.8,
        flag: "🇳🇵"
    },
    // Japanese
    {
        id: 5,
        name: "Salmon Sushi Platter",
        category: "japanese",
        price: "Rs. 850",
        description: "Fresh salmon nigiri and maki rolls crafted by our Japanese sushi master with premium rice.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80",
        rating: 4.9,
        flag: "🇯🇵"
    },
    {
        id: 6,
        name: "Tonkotsu Ramen",
        category: "japanese",
        price: "Rs. 680",
        description: "Rich pork bone broth ramen topped with chashu, soft-boiled egg, nori, and green onions.",
        image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=600&q=80",
        rating: 4.8,
        flag: "🇯🇵"
    },
    {
        id: 7,
        name: "Chicken Teriyaki",
        category: "japanese",
        price: "Rs. 620",
        description: "Grilled chicken glazed with homemade teriyaki sauce, served with steamed rice and miso soup.",
        image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&q=80",
        rating: 4.7,
        flag: "🇯🇵"
    },
    {
        id: 8,
        name: "Tempura Udon",
        category: "japanese",
        price: "Rs. 580",
        description: "Thick udon noodles in savory dashi broth with crispy prawn and vegetable tempura.",
        image: "https://images.unsplash.com/photo-1618841557871-b4664fbf0cb3?w=600&q=80",
        rating: 4.6,
        flag: "🇯🇵"
    },
    // Italian
    {
        id: 9,
        name: "Margherita Pizza",
        category: "italian",
        price: "Rs. 650",
        description: "Classic wood-fired pizza with San Marzano tomato sauce, fresh mozzarella, and basil.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
        rating: 4.9,
        flag: "🇮🇹"
    },
    {
        id: 10,
        name: "Fettuccine Alfredo",
        category: "italian",
        price: "Rs. 720",
        description: "Creamy parmesan pasta tossed with butter and black pepper, topped with grilled chicken.",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80",
        rating: 4.8,
        flag: "🇮🇹"
    },
    {
        id: 11,
        name: "Chicken Parmigiana",
        category: "italian",
        price: "Rs. 780",
        description: "Breaded chicken breast baked with marinara sauce and melted mozzarella, served with spaghetti.",
        image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=600&q=80",
        rating: 4.7,
        flag: "🇮🇹"
    },
    {
        id: 12,
        name: "Tiramisu",
        category: "italian",
        price: "Rs. 420",
        description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa.",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80",
        rating: 5.0,
        flag: "🇮🇹"
    }
];

// Testimonials Data
const testimonials = [
    {
        name: "Sunita Sharma",
        role: "Kathmandu Local",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
        text: "Food Hub Nepal is my family's favorite! Their momos taste just like home, and the sushi is incredibly fresh. We keep coming back for more."
    },
    {
        name: "Takeshi Yamamoto",
        role: "Traveler from Japan",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
        text: "I was amazed to find authentic Japanese food in Kathmandu. The ramen here reminds me of home. Truly a gem in Thamel."
    },
    {
        name: "Marco Rossi",
        role: "Italian Expat",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
        text: "Finally, real Italian pizza in Nepal! The wood-fired oven makes all the difference. Food Hub brings the best of three worlds together beautifully."
    },
    {
        name: "Emily Johnson",
        role: "Tourist from UK",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
        text: "What a wonderful surprise! I tried the Nepali thali and my partner had sushi. Both were exceptional. A must-visit in Kathmandu."
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loader = document.getElementById('loader');
    const navbar = document.getElementById('navbar');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const navLinks = document.querySelectorAll('.nav-link');
    const menuGrid = document.getElementById('menuGrid');
    const menuFilters = document.querySelectorAll('.menu-filter');
    const reservationModal = document.getElementById('reservationModal');
    const closeModal = document.getElementById('closeModal');
    const reservationBtns = [
        document.getElementById('reservationBtn'),
        document.getElementById('heroReservationBtn'),
        document.getElementById('offerReservationBtn'),
        document.getElementById('mobileReservationBtn')
    ];
    const reservationForm = document.getElementById('reservationForm');
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notificationMessage');
    const backToTop = document.getElementById('backToTop');
    const testimonialContainer = document.getElementById('testimonialContainer');
    const prevTestimonial = document.getElementById('prevTestimonial');
    const nextTestimonial = document.getElementById('nextTestimonial');
    const canvas = document.getElementById('particles');

    // Remove loader after page load
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 500);
        });
    }

    // Navbar scroll effect
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('nav-scrolled');
                navbar.classList.remove('py-4');
                navbar.classList.add('py-2');
            } else {
                navbar.classList.remove('nav-scrolled');
                navbar.classList.remove('py-2');
                navbar.classList.add('py-4');
            }

            if (backToTop) {
                if (window.scrollY > 500) {
                    backToTop.classList.remove('opacity-0', 'invisible');
                    backToTop.classList.add('opacity-100', 'visible');
                } else {
                    backToTop.classList.add('opacity-0', 'invisible');
                    backToTop.classList.remove('opacity-100', 'visible');
                }
            }
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                if (mobileMenu) mobileMenu.classList.remove('open');
            }
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile menu
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('open');
        });
    }
    if (closeMenuBtn && mobileMenu) {
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
        });
    }

    // Render menu items
    function renderMenu(filter = 'all') {
        const filteredItems = filter === 'all'
            ? menuItems
            : menuItems.filter(item => item.category === filter);

        menuGrid.innerHTML = filteredItems.map(item => {
            const categoryColors = {
                nepali: 'bg-red-700',
                japanese: 'bg-red-500',
                italian: 'bg-green-600'
            };
            return `
            <div class="menu-card bg-cream rounded-2xl overflow-hidden shadow-lg reveal active" data-category="${item.category}">
                <div class="relative overflow-hidden h-56">
                    <img src="${item.image}" alt="${item.name}" class="menu-img w-full h-full object-cover">
                    <div class="absolute top-4 left-4 ${categoryColors[item.category]} text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        ${item.category}
                    </div>
                    <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                        <i class="fas fa-star text-accent text-xs"></i>
                        <span class="text-sm font-semibold text-secondary">${item.rating}</span>
                    </div>
                </div>
                <div class="p-6">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="font-display text-xl font-bold text-secondary">${item.flag} ${item.name}</h3>
                        <span class="text-primary font-bold text-xl">${item.price}</span>
                    </div>
                    <p class="text-gray-600 text-sm mb-4 line-clamp-2">${item.description}</p>
                    <button class="w-full bg-secondary hover:bg-primary text-white py-3 rounded-xl font-medium transition-colors duration-300 flex items-center justify-center gap-2 add-to-cart">
                        Order Now <i class="fas fa-shopping-bag text-sm"></i>
                    </button>
                </div>
            </div>
        `;
        }).join('');
    }

    if (menuGrid) renderMenu();

    // Menu filter
    menuFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            menuFilters.forEach(f => {
                f.classList.remove('active', 'bg-primary', 'text-white');
                f.classList.add('bg-gray-100', 'text-secondary');
            });
            filter.classList.add('active', 'bg-primary', 'text-white');
            filter.classList.remove('bg-gray-100', 'text-secondary');
            renderMenu(filter.dataset.filter);
        });
    });

    // Add to cart notification
    if (menuGrid) {
        menuGrid.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart')) {
                showNotification('Item added to your order successfully!');
            }
        });
    }

    // Reservation modal
    reservationBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                reservationModal.classList.add('open');
                if (mobileMenu) mobileMenu.classList.remove('open');
            });
        }
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            reservationModal.classList.remove('open');
        });
    }

    if (reservationModal) {
        reservationModal.addEventListener('click', (e) => {
            if (e.target === reservationModal) {
                reservationModal.classList.remove('open');
            }
        });
    }

    // Form submissions
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            reservationModal.classList.remove('open');
            reservationForm.reset();
            showNotification('Your table has been reserved successfully at Food Hub Nepal!');
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            contactForm.reset();
            showNotification('Your message has been sent successfully!');
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsletterForm.reset();
            showNotification('Thank you for subscribing to our newsletter!');
        });
    }

    // Notification
    function showNotification(message) {
        if (!notificationMessage || !notification) return;
        notificationMessage.textContent = message;
        notification.classList.remove('translate-x-full');
        setTimeout(() => {
            notification.classList.add('translate-x-full');
        }, 4000);
    }

    // Back to top
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Testimonials slider
    let currentTestimonial = 0;

    function renderTestimonials() {
        if (!testimonialContainer) return;
        testimonialContainer.innerHTML = testimonials.map((testimonial, index) => `
            <div class="testimonial-slide ${index === currentTestimonial ? 'active' : ''}">
                <div class="text-center">
                    <div class="flex justify-center gap-1 mb-6">
                        ${Array(5).fill('<i class="fas fa-star text-accent"></i>').join('')}
                    </div>
                    <p class="text-gray-600 text-lg sm:text-xl italic mb-8 leading-relaxed">
                        "${testimonial.text}"
                    </p>
                    <div class="flex items-center justify-center gap-4">
                        <img src="${testimonial.image}" alt="${testimonial.name}" class="w-16 h-16 rounded-full object-cover border-4 border-primary/20">
                        <div class="text-left">
                            <h4 class="font-display text-xl font-bold text-secondary">${testimonial.name}</h4>
                            <p class="text-primary text-sm">${testimonial.role}</p>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderTestimonials();

    if (prevTestimonial) {
        prevTestimonial.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
            renderTestimonials();
        });
    }
    if (nextTestimonial) {
        nextTestimonial.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            renderTestimonials();
        });
    }

    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        renderTestimonials();
    }, 6000);

    // Scroll reveal animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // Particle canvas animation
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        let animationId;

        function resizeCanvas() {
            const heroSection = document.getElementById('home');
            canvas.width = heroSection.offsetWidth;
            canvas.height = heroSection.offsetHeight;
        }

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                ctx.fillStyle = `rgba(255, 107, 53, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            const numberOfParticles = Math.min(50, Math.floor((canvas.width * canvas.height) / 15000));
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particlesArray.forEach(particle => {
                particle.update();
                particle.draw();
            });
            animationId = requestAnimationFrame(animateParticles);
        }

        // Initialize canvas
        resizeCanvas();
        initParticles();
        animateParticles();

        window.addEventListener('resize', () => {
            resizeCanvas();
            initParticles();
        });

        // Cleanup on page unload
        window.addEventListener('beforeunload', () => {
            cancelAnimationFrame(animationId);
            observer.disconnect();
        });
    }
});

