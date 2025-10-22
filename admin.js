// ============================================
// HoodieStore - Admin Logic (admin.js)
// ============================================

(function() {
    'use strict';

    // Admin Credentials (Demo Only - Use Backend Auth in Production)
    const ADMIN_CREDENTIALS = {
        username: 'admin',
        password: 'admin123'
    };

    // Storage Keys
    const STORAGE_KEY = 'hoodiestore_products';
    const AUTH_KEY = 'hoodiestore_admin_auth';

    // DOM Elements
    const dashboardSection = document.getElementById('dashboardSection');
    const logoutBtn = document.getElementById('logoutBtn');
    const productsTableBody = document.getElementById('productsTableBody');
    const productModal = document.getElementById('productModal');
    const productForm = document.getElementById('productForm');
    const deleteModal = document.getElementById('deleteModal');
    const adminSearch = document.getElementById('adminSearch');

    // State
    let products = [];
    let isLoggedIn = false;
    let currentEditId = null;
    let deleteProductId = null;
    let currentImageDataUrl = null;

    // ============================================
    // Initialization
    // ============================================
    function init() {
        checkAuth();
        setupEventListeners();
    }

    // ============================================
    // Authentication
    // ============================================
    function checkAuth() {
        // Check if admin is logged in using localStorage (set by admin-login.html)
        const auth = localStorage.getItem('hoodie_admin_logged');
        isLoggedIn = auth === 'true';

        if (isLoggedIn) {
            showDashboard();
        } else {
            // Redirect to admin login page if not authenticated
            window.location.href = 'admin-login.html';
        }
    }

    function logout() {
        localStorage.removeItem('hoodie_admin_logged');
        isLoggedIn = false;
        // Save admin tab preference and redirect to main login
        localStorage.setItem('lastTab', 'admin');
        window.location.href = 'index.html';
    }

    function showLogin() {
        // Redirect to main login page with admin tab
        localStorage.setItem('lastTab', 'admin');
        window.location.href = 'index.html';
    }

    function showDashboard() {
        dashboardSection.style.display = 'block';
        logoutBtn.style.display = 'inline-flex';
        loadProducts();
        renderDashboard();
    }

    // ============================================
    // Product Management
    // ============================================
    function loadProducts() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                products = JSON.parse(stored);
            } catch (e) {
                products = [];
            }
        }
    }

    function saveProducts() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        
        // Notify customer page to reload
        window.dispatchEvent(new Event('storage'));
    }

    function renderDashboard() {
        updateStats();
        renderProductsTable();
    }

    function updateStats() {
        // Total Products
        document.getElementById('totalProducts').textContent = products.length;

        // Total Categories
        const categories = new Set(products.map(p => p.category).filter(Boolean));
        document.getElementById('totalCategories').textContent = categories.size;

        // Average Price
        const avgPrice = products.length > 0 
            ? Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length)
            : 0;
        document.getElementById('avgPrice').textContent = `₹${avgPrice}`;
    }

    function renderProductsTable(filterList = null) {
        const displayProducts = filterList || products;
        
        if (displayProducts.length === 0) {
            productsTableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                        <i class="fas fa-box-open" style="font-size: 48px; opacity: 0.3; display: block; margin-bottom: 16px;"></i>
                        No products found. Click "Add Product" to get started.
                    </td>
                </tr>
            `;
            return;
        }

        productsTableBody.innerHTML = '';
        displayProducts.forEach(product => {
            const row = createProductRow(product);
            productsTableBody.appendChild(row);
        });
    }

    function createProductRow(product) {
        const tr = document.createElement('tr');
        
        const tagsHtml = product.tags && product.tags.length > 0 
            ? product.tags.slice(0, 2).map(tag => `<span class="tag">${tag}</span>`).join(' ')
            : '<span class="muted">-</span>';

        tr.innerHTML = `
            <td><img src="${product.img}" alt="${product.title}"></td>
            <td>
                <div style="font-weight: 600;">${product.title}</div>
                <div class="muted" style="font-size: 12px;">ID: ${product.id}</div>
            </td>
            <td style="font-weight: 600;">₹${product.price}</td>
            <td>${product.category || '<span class="muted">-</span>'}</td>
            <td>${tagsHtml}</td>
            <td>
                <button class="btn btn-primary btn-small" onclick="window.editProduct('${product.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger btn-small" onclick="window.showDeleteConfirm('${product.id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        `;

        return tr;
    }

    // ============================================
    // Product CRUD Operations
    // ============================================
    window.showAddProductModal = function() {
        currentEditId = null;
        currentImageDataUrl = null;
        
        document.getElementById('modalTitle').innerHTML = '<i class="fas fa-plus"></i> Add New Product';
        productForm.reset();
        
        const preview = document.getElementById('imagePreview');
        preview.innerHTML = `
            <i class="fas fa-image"></i>
            <p>No image selected</p>
        `;
        
        productModal.classList.add('active');
    };

    window.editProduct = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        currentEditId = productId;
        currentImageDataUrl = product.img;

        document.getElementById('modalTitle').innerHTML = '<i class="fas fa-edit"></i> Edit Product';
        document.getElementById('productId').value = product.id;
        document.getElementById('productTitle').value = product.title;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productCategory').value = product.category || '';
        document.getElementById('productTags').value = product.tags ? product.tags.join(', ') : '';
        document.getElementById('productDesc').value = product.desc || '';
        document.getElementById('productStock').value = product.stock || 0;

        const preview = document.getElementById('imagePreview');
        if (product.img) {
            preview.innerHTML = `<img src="${product.img}" alt="Preview">`;
        }

        productModal.classList.add('active');
    };

    window.showDeleteConfirm = function(productId) {
        deleteProductId = productId;
        deleteModal.classList.add('active');
    };

    window.confirmDelete = function() {
        if (!deleteProductId) return;

        products = products.filter(p => p.id !== deleteProductId);
        saveProducts();
        renderDashboard();
        closeDeleteModal();
        
        deleteProductId = null;
    };

    window.closeProductModal = function() {
        productModal.classList.remove('active');
        currentEditId = null;
        currentImageDataUrl = null;
    };

    window.closeDeleteModal = function() {
        deleteModal.classList.remove('active');
        deleteProductId = null;
    };

    // ============================================
    // Image Handling
    // ============================================
    window.loadImageFromUrl = function() {
        const url = document.getElementById('imageUrl').value.trim();
        if (!url) {
            alert('Please enter an image URL');
            return;
        }

        // Validate URL format
        try {
            new URL(url);
        } catch (e) {
            alert('Please enter a valid URL');
            return;
        }

        currentImageDataUrl = url;
        const preview = document.getElementById('imagePreview');
        preview.innerHTML = `<img src="${url}" alt="Preview" onerror="this.parentElement.innerHTML='<i class=\\'fas fa-exclamation-triangle\\'></i><p>Failed to load image</p>'">`;
    };

    // ============================================
    // Export Products
    // ============================================
    window.exportProducts = function() {
        if (products.length === 0) {
            alert('No products to export');
            return;
        }

        const dataStr = JSON.stringify(products, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `hoodiestore-products-${Date.now()}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    };

    // ============================================
    // Search Products
    // ============================================
    function searchAdminProducts(query) {
        query = query.toLowerCase().trim();
        
        if (!query) {
            renderProductsTable();
            return;
        }

        const filtered = products.filter(product => {
            const searchText = `${product.title} ${product.desc} ${product.category} ${product.tags?.join(' ')} ${product.id}`.toLowerCase();
            return searchText.includes(query);
        });

        renderProductsTable(filtered);
    }

    // ============================================
    // Event Listeners
    // ============================================
    function setupEventListeners() {
        // Logout
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                logout();
            }
        });

        // Product form
        productForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const title = document.getElementById('productTitle').value.trim();
            const price = parseInt(document.getElementById('productPrice').value);
            const category = document.getElementById('productCategory').value.trim();
            const tagsInput = document.getElementById('productTags').value.trim();
            const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(Boolean) : [];
            const desc = document.getElementById('productDesc').value.trim();
            const stock = parseInt(document.getElementById('productStock').value) || 0;

            if (!title) {
                alert('Please enter a product name');
                return;
            }

            if (!price || price <= 0) {
                alert('Please enter a valid price');
                return;
            }

            if (!currentImageDataUrl) {
                alert('Please upload or select an image');
                return;
            }

            const productData = {
                id: currentEditId || `prod_${Date.now()}`,
                title,
                price,
                category,
                tags,
                desc,
                img: currentImageDataUrl,
                stock
            };

            if (currentEditId) {
                // Update existing product
                const index = products.findIndex(p => p.id === currentEditId);
                if (index !== -1) {
                    products[index] = productData;
                }
            } else {
                // Add new product
                products.unshift(productData);
            }

            saveProducts();
            renderDashboard();
            window.closeProductModal();
        });

        // Image file upload
        document.getElementById('imageFile').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            // Validate file size (2MB max)
            if (file.size > 2 * 1024 * 1024) {
                alert('File size must be less than 2MB');
                e.target.value = '';
                return;
            }

            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select a valid image file');
                e.target.value = '';
                return;
            }

            const reader = new FileReader();
            reader.onload = function(event) {
                currentImageDataUrl = event.target.result;
                const preview = document.getElementById('imagePreview');
                preview.innerHTML = `<img src="${currentImageDataUrl}" alt="Preview">`;
            };
            reader.readAsDataURL(file);
        });

        // Search
        if (adminSearch) {
            adminSearch.addEventListener('input', (e) => {
                searchAdminProducts(e.target.value);
            });
        }

        // Close modals on overlay click
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                window.closeProductModal();
            }
        });

        deleteModal.addEventListener('click', (e) => {
            if (e.target === deleteModal) {
                window.closeDeleteModal();
            }
        });

        // Listen for Enter key on login
        document.getElementById('adminPassword').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                loginForm.dispatchEvent(new Event('submit'));
            }
        });
    }

    // ============================================
    // Start Application
    // ============================================
    init();

})();
