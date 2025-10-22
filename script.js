// ============================================
// HoodieStore - Customer Logic (script.js)
// ============================================

(function() {
    'use strict';

    // Storage Keys
    const STORAGE_KEY = 'hoodiestore_products';
    const CART_KEY = 'hoodiestore_cart';

    // Sample Products (Initial Seed Data)
    const SAMPLE_PRODUCTS = [
        {
            id: 'prod_001',
            title: 'Classic Black Hoodie',
            price: 1299,
            category: 'Classic',
            tags: ['black', 'classic', 'unisex', 'cotton'],
            desc: 'Premium cotton blend hoodie with a relaxed fit. Perfect for everyday wear with kangaroo pocket and adjustable drawstring hood.',
            img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
            stock: 25
        },
        {
            id: 'prod_002',
            title: 'Heather Grey Pullover',
            price: 1199,
            category: 'Casual',
            tags: ['grey', 'pullover', 'comfortable'],
            desc: 'Soft heather grey pullover hoodie. Features ribbed cuffs and waistband for a snug fit. Machine washable.',
            img: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&q=80',
            stock: 30
        },
        {
            id: 'prod_003',
            title: 'Violet Zip-Up Hoodie',
            price: 1599,
            category: 'Premium',
            tags: ['violet', 'zip', 'premium', 'stylish'],
            desc: 'Full-zip hoodie with contrast zipper and modern design. Made from high-quality fleece material for extra warmth.',
            img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
            stock: 15
        },
        {
            id: 'prod_004',
            title: 'Navy Blue Essential',
            price: 1399,
            category: 'Classic',
            tags: ['navy', 'essential', 'everyday'],
            desc: 'Essential navy blue hoodie for your wardrobe. Timeless design with comfortable fit and durable construction.',
            img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
            stock: 20
        },
        {
            id: 'prod_005',
            title: 'Olive Green Oversized',
            price: 1499,
            category: 'Trendy',
            tags: ['olive', 'oversized', 'trendy', 'streetwear'],
            desc: 'Trendy oversized hoodie in olive green. Perfect for streetwear looks with dropped shoulders and relaxed fit.',
            img: 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800&q=80',
            stock: 18
        },
        {
            id: 'prod_006',
            title: 'White Minimalist',
            price: 1249,
            category: 'Casual',
            tags: ['white', 'minimalist', 'clean'],
            desc: 'Clean white hoodie with minimalist design. Goes with everything in your wardrobe. Premium quality fabric.',
            img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
            stock: 22
        }
    ];

    // DOM Elements
    const productGrid = document.getElementById('productGrid');
    const searchInput = document.getElementById('searchInput');
    const cartToggle = document.getElementById('cartToggle');
    const cartCount = document.getElementById('cartCount');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutModal = document.getElementById('checkoutModal');
    const checkoutForm = document.getElementById('checkoutForm');
    const successModal = document.getElementById('successModal');
    const filterButtons = document.getElementById('filterButtons');
    const emptyState = document.getElementById('emptyState');

    // State
    let products = [];
    let cart = [];
    let activeFilter = 'all';

    // ============================================
    // Initialization
    // ============================================
    function init() {
        loadProducts();
        loadCart();
        renderProducts();
        renderCart();
        updateCartCount();
        generateFilters();
        setupEventListeners();
    }

    // ============================================
    // Local Storage Functions
    // ============================================
    function loadProducts() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                products = JSON.parse(stored);
            } catch (e) {
                products = [...SAMPLE_PRODUCTS];
                saveProducts();
            }
        } else {
            products = [...SAMPLE_PRODUCTS];
            saveProducts();
        }
    }

    function saveProducts() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }

    function loadCart() {
        const stored = localStorage.getItem(CART_KEY);
        if (stored) {
            try {
                cart = JSON.parse(stored);
            } catch (e) {
                cart = [];
            }
        }
    }

    function saveCart() {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    // ============================================
    // Render Functions
    // ============================================
    function renderProducts(filterList = null) {
        const displayProducts = filterList || products;
        
        if (displayProducts.length === 0) {
            productGrid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        productGrid.style.display = 'grid';
        emptyState.style.display = 'none';
        productGrid.innerHTML = '';

        displayProducts.forEach(product => {
            const card = createProductCard(product);
            productGrid.appendChild(card);
        });
    }

    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const tagsHtml = product.tags && product.tags.length > 0 
            ? `<div class="product-tags">${product.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}</div>`
            : '';

        card.innerHTML = `
            <img src="${product.img}" alt="${product.title}" class="product-image" loading="lazy">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-desc">${product.desc || ''}</p>
                ${tagsHtml}
                <div class="product-footer">
                    <div>
                        <div class="product-price">₹${product.price}</div>
                        <div class="muted" style="font-size: 12px;">
                            <i class="fas fa-box"></i> ${product.stock || 0} in stock
                        </div>
                    </div>
                    <button class="btn btn-primary" onclick="window.addToCart('${product.id}')" 
                            ${!product.stock || product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i> Add
                    </button>
                </div>
            </div>
        `;

        return card;
    }

    function renderCart() {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <h4>Your cart is empty</h4>
                    <p>Add some hoodies to get started!</p>
                </div>
            `;
            updateCartTotal();
            return;
        }

        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = createCartItem(item);
            cartItems.appendChild(cartItem);
        });

        updateCartTotal();
    }

    function createCartItem(item) {
        const div = document.createElement('div');
        div.className = 'cart-item';
        
        div.innerHTML = `
            <img src="${item.img}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="window.updateQuantity('${item.id}', -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span style="font-weight: 600; min-width: 30px; text-align: center;">${item.qty}</span>
                    <button class="qty-btn" onclick="window.updateQuantity('${item.id}', 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="btn btn-danger btn-small" onclick="window.removeFromCart('${item.id}')" 
                            style="margin-left: 8px; padding: 6px 10px;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;

        return div;
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCount.textContent = totalItems;
    }

    function updateCartTotal() {
        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        cartTotal.textContent = `₹${total}`;
    }

    function generateFilters() {
        const categories = new Set();
        products.forEach(p => {
            if (p.category) categories.add(p.category);
        });

        filterButtons.innerHTML = '<button class="filter-btn active" data-filter="all">All</button>';
        
        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = 'filter-btn';
            btn.dataset.filter = cat;
            btn.textContent = cat;
            filterButtons.appendChild(btn);
        });
    }

    // ============================================
    // Cart Functions
    // ============================================
    window.addToCart = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        if (!product.stock || product.stock === 0) {
            alert('Sorry, this product is out of stock!');
            return;
        }

        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            if (existingItem.qty >= product.stock) {
                alert(`Sorry, only ${product.stock} items available in stock!`);
                return;
            }
            existingItem.qty++;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                img: product.img,
                qty: 1
            });
        }

        saveCart();
        renderCart();
        updateCartCount();
        
        // Show cart briefly
        showCart();
        setTimeout(() => {
            // Auto-hide after 2 seconds if user wants to continue shopping
        }, 2000);
    };

    window.updateQuantity = function(productId, delta) {
        const item = cart.find(i => i.id === productId);
        if (!item) return;

        const product = products.find(p => p.id === productId);
        
        item.qty += delta;

        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== productId);
        } else if (product && item.qty > product.stock) {
            alert(`Sorry, only ${product.stock} items available!`);
            item.qty = product.stock;
        }

        saveCart();
        renderCart();
        updateCartCount();
    };

    window.removeFromCart = function(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        renderCart();
        updateCartCount();
    };

    window.clearCart = function() {
        if (cart.length === 0) return;
        
        if (confirm('Are you sure you want to clear your cart?')) {
            cart = [];
            saveCart();
            renderCart();
            updateCartCount();
        }
    };

    // ============================================
    // UI Functions
    // ============================================
    function showCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function hideCart() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    window.openCheckout = function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        // Generate checkout summary
        const summary = document.getElementById('checkoutSummary');
        const itemsHtml = cart.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span>${item.title} × ${item.qty}</span>
                <span>₹${item.price * item.qty}</span>
            </div>
        `).join('');

        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        
        summary.innerHTML = `
            <h4 style="margin-bottom: 12px;"><i class="fas fa-receipt"></i> Order Summary</h4>
            ${itemsHtml}
            <hr style="border: none; border-top: 1px solid var(--border); margin: 12px 0;">
            <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: 700;">
                <span>Total:</span>
                <span style="color: var(--primary);">₹${total}</span>
            </div>
        `;

        checkoutModal.classList.add('active');
        hideCart();
    };

    window.closeCheckout = function() {
        checkoutModal.classList.remove('active');
    };

    window.closeSuccessModal = function() {
        successModal.classList.remove('active');
    };

    // ============================================
    // Search & Filter
    // ============================================
    function searchProducts(query) {
        query = query.toLowerCase().trim();
        
        if (!query) {
            filterProducts(activeFilter);
            return;
        }

        let filtered = products.filter(product => {
            const searchText = `${product.title} ${product.desc} ${product.category} ${product.tags?.join(' ')}`.toLowerCase();
            return searchText.includes(query);
        });

        if (activeFilter !== 'all') {
            filtered = filtered.filter(p => p.category === activeFilter);
        }

        renderProducts(filtered);
    }

    function filterProducts(category) {
        activeFilter = category;

        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            if (btn.dataset.filter === category) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        if (category === 'all') {
            const query = searchInput.value;
            if (query) {
                searchProducts(query);
            } else {
                renderProducts();
            }
        } else {
            let filtered = products.filter(p => p.category === category);
            const query = searchInput.value;
            if (query) {
                query.toLowerCase();
                filtered = filtered.filter(product => {
                    const searchText = `${product.title} ${product.desc} ${product.tags?.join(' ')}`.toLowerCase();
                    return searchText.includes(query);
                });
            }
            renderProducts(filtered);
        }
    }

    // ============================================
    // Event Listeners
    // ============================================
    function setupEventListeners() {
        // Cart toggle
        cartToggle.addEventListener('click', showCart);
        closeCart.addEventListener('click', hideCart);
        cartOverlay.addEventListener('click', hideCart);

        // Search
        searchInput.addEventListener('input', (e) => {
            searchProducts(e.target.value);
        });

        // Filters
        filterButtons.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                filterProducts(e.target.dataset.filter);
            }
        });

        // Checkout form
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('custName').value,
                email: document.getElementById('custEmail').value,
                phone: document.getElementById('custPhone').value,
                address: document.getElementById('custAddress').value,
                city: document.getElementById('custCity').value,
                pin: document.getElementById('custPin').value,
                payment: document.querySelector('input[name="payment"]:checked').value
            };

            // Simulate order placement
            console.log('Order placed:', { customer: formData, items: cart });

            // Clear cart
            cart = [];
            saveCart();
            renderCart();
            updateCartCount();

            // Show success modal
            closeCheckout();
            successModal.classList.add('active');

            // Reset form
            checkoutForm.reset();
        });

        // Close modals on overlay click
        checkoutModal.addEventListener('click', (e) => {
            if (e.target === checkoutModal) {
                closeCheckout();
            }
        });

        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                window.closeSuccessModal();
            }
        });
    }

    // ============================================
    // Expose reload function for admin updates
    // ============================================
    window.reloadProducts = function() {
        loadProducts();
        renderProducts();
        generateFilters();
    };

    // ============================================
    // Start Application
    // ============================================
    init();

    // Check if user is logged in (optional - for enhanced UX)
    const isLoggedIn = sessionStorage.getItem('customerLoggedIn');
    if (!isLoggedIn) {
        // User not logged in - could show a banner or notification
        console.log('Browsing as guest');
    }

})();
