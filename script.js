// Product data
const products = [
    {
        id: 1,
        title: "School Uniform Set",
        description: "Complete school uniform with shirt, pants, and tie",
        price: 1299,
        originalPrice: 1899,
        image: "images/project-01.png",
        badge: "30% OFF",
        category: "school"
    },
    {
        id: 2,
        title: "Corporate Suit",
        description: "Professional business suit for corporate environment",
        price: 3499,
        originalPrice: 4999,
        image: "images/project-02.png",
        badge: "30% OFF",
        category: "corporate"
    },
    {
        id: 3,
        title: "Hotel Staff Uniform",
        description: "Elegant uniform for hotel and restaurant staff",
        price: 1899,
        originalPrice: 2699,
        image: "images/project-03.png",
        badge: "30% OFF",
        category: "hotel"
    },
    {
        id: 4,
        title: "Factory Workwear",
        description: "Durable and comfortable factory worker uniform",
        price: 999,
        originalPrice: 1499,
        image: "images/project-04.png",
        badge: "33% OFF",
        category: "factory"
    },
    {
        id: 5,
        title: "Medical Scrubs",
        description: "Comfortable and hygienic medical uniforms",
        price: 799,
        originalPrice: 1199,
        image: "images/blog-01.png",
        badge: "33% OFF",
        category: "hospital"
    },
    {
        id: 6,
        title: "Security Uniform",
        description: "Professional security guard uniform",
        price: 1599,
        originalPrice: 2299,
        image: "images/blog-02.png",
        badge: "30% OFF",
        category: "security"
    },
    {
        id: 7,
        title: "Retail Staff Uniform",
        description: "Modern and stylish retail employee uniform",
        price: 1199,
        originalPrice: 1699,
        image: "images/blog-03.png",
        badge: "29% OFF",
        category: "retail"
    },
    {
        id: 8,
        title: "Custom T-Shirt",
        description: "Custom printed t-shirts for any occasion",
        price: 299,
        originalPrice: 449,
        image: "images/blog-04.png",
        badge: "33% OFF",
        category: "tshirt"
    }
];

// Play video function
function playVideo() {
    // In a real implementation, this would open a video modal or navigate to a video page
    showNotification('Video feature coming soon!', 'info');
}

// Subscribe to newsletter
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Show success message
    showNotification('Thank you for subscribing! We will send updates to ' + email, 'success');
    
    // Reset form
    event.target.reset();
    
    // Log subscription (in real implementation, this would be sent to a server)
    console.log('Newsletter subscription:', email);
}

// Animate stats on scroll
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.textContent);
                let currentValue = 0;
                const increment = finalValue / 50;
                const timer = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= finalValue) {
                        currentValue = finalValue;
                        clearInterval(timer);
                    }
                    target.textContent = Math.floor(currentValue);
                }, 30);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    initializeAnimations();
    initializeScrollEffects();
    initializeFormHandlers();
    animateStats();
});

// Load products into the grid
function loadProducts() {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;

    productGrid.innerHTML = '';
    
    products.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productGrid.appendChild(productCard);
    });
}

// Create a product card element
function createProductCard(product, index) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';
    col.style.animationDelay = `${index * 0.1}s`;
    col.classList.add('fade-in');
    
    col.innerHTML = `
        <div class="product-card">
            <div class="product-image" style="background-image: url('${product.image}')">
                <span class="product-badge">${product.badge}</span>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    ₹${product.price}
                    <span class="original-price">₹${product.originalPrice}</span>
                </div>
                <button class="btn btn-primary w-100" onclick="getProductQuote(${product.id})">
                    Get Quote
                </button>
            </div>
        </div>
    `;
    
    return col;
}

// Initialize animations on scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.industry-card, .feature-item, .testimonial-card, .contact-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize scroll effects
function initializeScrollEffects() {
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#fff';
            navbar.style.backdropFilter = 'none';
        }
    });

    // Scroll to top button
    createScrollTopButton();
}

// Create scroll to top button
function createScrollTopButton() {
    const scrollTopBtn = document.createElement('div');
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    scrollTopBtn.onclick = scrollToTop;
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Initialize form handlers
function initializeFormHandlers() {
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', handleQuoteFormSubmit);
    }
}

// Handle quote form submission
function handleQuoteFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        industry: document.getElementById('industry').value,
        message: document.getElementById('message').value
    };

    // Show success message
    showNotification('Thank you for your request! We will contact you soon.', 'success');
    
    // Reset form
    e.target.reset();
    
    // Log form data (in real implementation, this would be sent to a server)
    console.log('Quote request:', formData);
}

// Get quote for specific product
function getProductQuote(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Scroll to contact form
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        
        // Pre-fill form with product information
        setTimeout(() => {
            const messageField = document.getElementById('message');
            if (messageField) {
                messageField.value = `I'm interested in: ${product.title} - ${product.description}`;
                messageField.focus();
            }
        }, 500);
    }
}

// Open WhatsApp
function openWhatsApp() {
    const phoneNumber = '+917619180520';
    const message = encodeURIComponent('Hi! I would like to inquire about your uniform services.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Open quote form
function openQuoteForm() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
        document.getElementById('name').focus();
    }, 500);
}

// Scroll to products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="bi bi-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 9999;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add CSS animation for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
`;
document.head.appendChild(notificationStyles);

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.animation = 'fadeIn 0.5s ease';
        });
    });
});

// Handle carousel pause on hover
const carousel = document.getElementById('heroCarousel');
if (carousel) {
    carousel.addEventListener('mouseenter', function() {
        const bootstrapCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bootstrapCarousel) {
            bootstrapCarousel.pause();
        }
    });

    carousel.addEventListener('mouseleave', function() {
        const bootstrapCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bootstrapCarousel) {
            bootstrapCarousel.cycle();
        }
    });
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open modals or notifications
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.remove();
        }
    }
});

// Performance optimization - Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(function() {
    // Scroll-related optimizations can go here
}, 100));
