// Book data with attractive titles and high-quality images
const books = [
    // Farming & Agriculture
    {
        id: 1,
        title: "Sustainable Farming Revolution: Modern Techniques for Tomorrow's Agriculture",
        author: "Dr. Emily Green",
        category: "farming",
        price: 29.99,
        image: "https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "A comprehensive guide to modern sustainable farming practices that maximize yield while preserving environmental health. Learn cutting-edge techniques for soil management, crop rotation, and organic pest control that are transforming agriculture worldwide.",
        rating: 4.8,
        reviews: 342
    },
    {
        id: 2,
        title: "From Seed to Harvest: The Complete Organic Gardening Masterclass",
        author: "Michael Thompson",
        category: "farming",
        price: 24.99,
        image: "https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Master the art of organic gardening with this beautifully illustrated guide. From soil preparation to harvest techniques, discover how to grow nutrient-rich vegetables and herbs naturally, creating a thriving garden ecosystem.",
        rating: 4.7,
        reviews: 189
    },
    {
        id: 3,
        title: "Climate-Smart Agriculture: Adapting Farms for a Changing World",
        author: "Prof. Sarah Martinez",
        category: "farming",
        price: 34.99,
        image: "https://images.pexels.com/photos/2252580/pexels-photo-2252580.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Navigate the challenges of climate change with innovative farming solutions. This handbook provides practical strategies for adapting agricultural practices to changing weather patterns while maintaining productivity and profitability.",
        rating: 4.9,
        reviews: 276
    },
    {
        id: 4,
        title: "Permaculture Design Principles: Creating Self-Sustaining Food Systems",
        author: "David Wilson",
        category: "farming",
        price: 27.99,
        image: "https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Create self-sustaining agricultural systems with permaculture design. Learn how to work with nature to create productive, resilient, and beautiful landscapes that provide food, medicine, and habitat for generations.",
        rating: 4.6,
        reviews: 154
    },

    // Programming
    {
        id: 5,
        title: "Modern React Development Mastery: Hooks, Context, and Beyond",
        author: "Alex Chen",
        category: "programming",
        price: 39.99,
        image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Master React development with hooks, context, and modern patterns. Build scalable applications with TypeScript, testing strategies, and performance optimization techniques that industry leaders use in production.",
        rating: 4.9,
        reviews: 523
    },
    {
        id: 6,
        title: "Full-Stack JavaScript Architecture: From Frontend to Backend Excellence",
        author: "Jessica Rodriguez",
        category: "programming",
        price: 44.99,
        image: "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Build complete web applications from frontend to backend. Learn Node.js, Express, React, and database design with real-world projects and deployment strategies that prepare you for professional development.",
        rating: 4.8,
        reviews: 367
    },
    {
        id: 7,
        title: "Python for Data Science Excellence: Analytics, ML, and Visualization",
        author: "Dr. Robert Kim",
        category: "programming",
        price: 36.99,
        image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Unlock the power of Python for data analysis, machine learning, and visualization. From pandas to TensorFlow, master the tools that drive modern data science and artificial intelligence applications.",
        rating: 4.7,
        reviews: 428
    },
    {
        id: 8,
        title: "Clean Code Architecture Patterns: Building Maintainable Software",
        author: "Martin Foster",
        category: "programming",
        price: 41.99,
        image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Write maintainable, scalable code with proven architectural patterns. Learn SOLID principles, design patterns, and refactoring techniques that create lasting software solutions in any programming language.",
        rating: 4.9,
        reviews: 612
    },

    // Skills Development
    {
        id: 9,
        title: "Leadership in the Digital Age: Managing Remote Teams and Virtual Success",
        author: "Diana Park",
        category: "skills",
        price: 28.99,
        image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Navigate modern leadership challenges with confidence. Develop emotional intelligence, remote team management skills, and digital communication strategies that drive success in today's distributed workplace.",
        rating: 4.6,
        reviews: 234
    },
    {
        id: 10,
        title: "Creative Problem Solving Toolkit: Innovation Strategies That Work",
        author: "James Anderson",
        category: "skills",
        price: 25.99,
        image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Unlock your creative potential with proven problem-solving methodologies. Learn design thinking, innovation frameworks, and collaborative techniques that drive breakthrough solutions in any field.",
        rating: 4.7,
        reviews: 198
    },
    {
        id: 11,
        title: "Mindful Productivity Revolution: Balance Efficiency with Well-being",
        author: "Lisa Chang",
        category: "skills",
        price: 22.99,
        image: "https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Transform your productivity with mindfulness techniques. Balance efficiency with well-being through time management strategies that actually work in the real world, reducing stress while increasing output.",
        rating: 4.8,
        reviews: 321
    },
    {
        id: 12,
        title: "Communication Mastery for Success: Persuasion, Influence, and Connection",
        author: "Carlos Rodriguez",
        category: "skills",
        price: 26.99,
        image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Master the art of effective communication in personal and professional settings. Develop persuasion skills, active listening techniques, and conflict resolution strategies that build lasting relationships.",
        rating: 4.5,
        reviews: 167
    },

    // Education
    {
        id: 13,
        title: "Future-Ready Learning Strategies: Preparing Students for Tomorrow",
        author: "Dr. Angela White",
        category: "education",
        price: 31.99,
        image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Prepare students for tomorrow's challenges with innovative teaching methods. Explore technology integration, personalized learning, and 21st-century skill development that creates lifelong learners.",
        rating: 4.7,
        reviews: 289
    },
    {
        id: 14,
        title: "The Science of Effective Learning: Evidence-Based Study Techniques",
        author: "Dr. Benjamin Taylor",
        category: "education",
        price: 29.99,
        image: "https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Discover evidence-based learning techniques that maximize retention and understanding. Apply cognitive science principles to study methods, memory techniques, and skill acquisition for accelerated learning.",
        rating: 4.8,
        reviews: 356
    },
    {
        id: 15,
        title: "Digital Literacy for Educators: Technology Integration Made Simple",
        author: "Rachel Morgan",
        category: "education",
        price: 33.99,
        image: "https://images.pexels.com/photos/261895/pexels-photo-261895.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Bridge the digital divide with practical strategies for integrating technology in education. Learn how to use digital tools effectively while maintaining pedagogical excellence and student engagement.",
        rating: 4.6,
        reviews: 203
    },
    {
        id: 16,
        title: "Inclusive Education Excellence: Creating Learning Environments for All",
        author: "Dr. Maria Santos",
        category: "education",
        price: 35.99,
        image: "https://images.pexels.com/photos/207662/pexels-photo-207662.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Create learning environments where every student thrives. Implement universal design principles, differentiated instruction, and culturally responsive teaching practices that celebrate diversity.",
        rating: 4.9,
        reviews: 445
    }
];

// Global variables
let currentBooks = [...books];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentSlide = 0;
const slogans = document.querySelectorAll('.slogan');
const sloganBtns = document.querySelectorAll('.slogan-btn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    displayBooks(currentBooks);
    updateCartCount();
    initializeHeroSlider();
    setupEventListeners();
});

// Hero slider functionality
function initializeHeroSlider() {
    // Auto-advance slides
    setInterval(() => {
        nextSlide();
    }, 4000);
}

function nextSlide() {
    slogans[currentSlide].classList.remove('active');
    sloganBtns[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + 1) % slogans.length;
    
    slogans[currentSlide].classList.add('active');
    sloganBtns[currentSlide].classList.add('active');
}

function goToSlide(slideIndex) {
    slogans[currentSlide].classList.remove('active');
    sloganBtns[currentSlide].classList.remove('active');
    
    currentSlide = slideIndex;
    
    slogans[currentSlide].classList.add('active');
    sloganBtns[currentSlide].classList.add('active');
}

// Event listeners setup
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);

    // Category navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            handleCategoryFilter(e.target.dataset.category);
            updateActiveNavLink(e.target);
        });
    });

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            handleCategoryFilter(e.target.dataset.filter);
            updateActiveFilterBtn(e.target);
        });
    });

    // Hero slider controls
    sloganBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => goToSlide(index));
    });

    // Modal controls
    const bookModal = document.getElementById('bookModal');
    const cartModal = document.getElementById('cartModal');
    const closeModal = document.getElementById('closeModal');
    const closeCartModal = document.getElementById('closeCartModal');

    closeModal.addEventListener('click', () => bookModal.style.display = 'none');
    closeCartModal.addEventListener('click', () => cartModal.style.display = 'none');

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === bookModal) bookModal.style.display = 'none';
        if (e.target === cartModal) cartModal.style.display = 'none';
    });

    // Cart button
    const cartBtn = document.getElementById('cartBtn');
    cartBtn.addEventListener('click', showCartModal);

    // Add to cart button in modal
    const addToCartBtn = document.getElementById('addToCartBtn');
    addToCartBtn.addEventListener('click', handleAddToCartFromModal);
}

// Display books in the grid
function displayBooks(booksToShow) {
    const booksGrid = document.getElementById('booksGrid');
    const noResults = document.getElementById('noResults');

    if (booksToShow.length === 0) {
        booksGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    booksGrid.style.display = 'grid';
    noResults.style.display = 'none';

    booksGrid.innerHTML = booksToShow.map(book => `
        <div class="book-card" onclick="showBookModal(${book.id})">
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}" loading="lazy">
                <div class="book-price">₹${book.price}</div>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <div class="book-rating">
                    <div class="stars">
                        ${generateStars(book.rating)}
                    </div>
                    <span class="rating-text">(${book.reviews})</span>
                </div>
                <span class="book-category category-${book.category}">
                    ${book.category.charAt(0).toUpperCase() + book.category.slice(1)}
                </span>
                <p class="book-description">${book.description}</p>
                <button class="view-details-btn">View Details</button>
            </div>
        </div>
    `).join('');
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';

    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star star"></i>';
    }

    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt star"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star star empty"></i>';
    }

    return starsHTML;
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    currentBooks = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.category.toLowerCase().includes(searchTerm)
    );
    displayBooks(currentBooks);
}

// Category filtering
function handleCategoryFilter(category) {
    if (category === 'all') {
        currentBooks = [...books];
    } else {
        currentBooks = books.filter(book => book.category === category);
    }
    displayBooks(currentBooks);
}

// Update active navigation link
function updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Update active filter button
function updateActiveFilterBtn(activeBtn) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    activeBtn.classList.add('active');
}

// Show book details modal
function showBookModal(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    document.getElementById('modalImage').src = book.image;
    document.getElementById('modalTitle').textContent = book.title;
    document.getElementById('modalAuthor').textContent = `by ${book.author}`;
    document.getElementById('modalPrice').textContent = `₹${book.price}`;
    document.getElementById('modalDescription').textContent = book.description;
    document.getElementById('modalCategory').textContent = book.category.charAt(0).toUpperCase() + book.category.slice(1);
    
    // Set rating
    const modalRating = document.getElementById('modalRating');
    modalRating.innerHTML = `
        <div class="stars">
            ${generateStars(book.rating)}
        </div>
        <span class="rating-text">${book.rating} (${book.reviews} reviews)</span>
    `;

    // Store current book ID for add to cart
    document.getElementById('addToCartBtn').dataset.bookId = bookId;

    document.getElementById('bookModal').style.display = 'block';
}

// Add to cart from modal
function handleAddToCartFromModal(e) {
    const bookId = parseInt(e.target.dataset.bookId);
    const book = books.find(b => b.id === bookId);
    if (book) {
        addToCart(book);
        document.getElementById('bookModal').style.display = 'none';
    }
}

// Add book to cart
function addToCart(book) {
    cart.push(book);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`"${book.title}" added to cart!`);
}

// Remove book from cart
function removeFromCart(bookId) {
    const index = cart.findIndex(book => book.id === bookId);
    if (index > -1) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        displayCartItems();
    }
}

// Update cart count display
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    cartCount.textContent = cart.length;
    cartCount.style.display = cart.length > 0 ? 'flex' : 'none';
}

// Show cart modal
function showCartModal() {
    displayCartItems();
    document.getElementById('cartModal').style.display = 'block';
}

// Display cart items
function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '';
        cartEmpty.style.display = 'block';
        cartTotal.style.display = 'none';
        return;
    }

    cartEmpty.style.display = 'none';
    cartTotal.style.display = 'block';

    cartItems.innerHTML = cart.map(book => `
        <div class="cart-item">
            <img src="${book.image}" alt="${book.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${book.title}</div>
                <div class="cart-item-author">by ${book.author}</div>
                <div class="cart-item-price">₹${book.price}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${book.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    // Calculate total
    const total = cart.reduce((sum, book) => sum + book.price, 0);
    document.getElementById('totalAmount').textContent = total.toFixed(2);
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #22c55e;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;

    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}
