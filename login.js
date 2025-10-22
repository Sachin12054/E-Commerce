// ============================================
// HoodieStore - Login Page JavaScript
// Tab Switching & Authentication Logic
// ============================================

(function() {
    'use strict';

    // Admin Credentials
    const ADMIN_CREDENTIALS = {
        username: 'admin',
        password: 'admin123'
    };

    // Demo Customer Credentials (for demo purposes)
    const DEMO_CUSTOMER = {
        email: 'customer@hoodiestore.com',
        password: 'customer123'
    };

    // Initialize
    document.addEventListener('DOMContentLoaded', function() {
        setupEventListeners();
        checkRememberedUsers();
    });

    // ============================================
    // Tab Switching with Animation
    // ============================================
    window.switchTab = function(tab) {
        const customerTab = document.getElementById('customerTab');
        const adminTab = document.getElementById('adminTab');
        const tabIndicator = document.getElementById('tabIndicator');
        const customerBtn = document.querySelector('[data-tab="customer"]');
        const adminBtn = document.querySelector('[data-tab="admin"]');

        // Remove active classes
        customerBtn.classList.remove('active');
        adminBtn.classList.remove('active');

        if (tab === 'customer') {
            // Show customer tab
            customerBtn.classList.add('active');
            tabIndicator.classList.remove('move-right');
            
            // Animate tab transition
            if (adminTab.classList.contains('active')) {
                adminTab.classList.add('slide-out');
                setTimeout(() => {
                    adminTab.classList.remove('active', 'slide-out');
                    customerTab.classList.add('active');
                }, 300);
            } else {
                customerTab.classList.add('active');
            }
        } else {
            // Show admin tab
            adminBtn.classList.add('active');
            tabIndicator.classList.add('move-right');
            
            // Animate tab transition
            if (customerTab.classList.contains('active')) {
                customerTab.classList.add('slide-out');
                setTimeout(() => {
                    customerTab.classList.remove('active', 'slide-out');
                    adminTab.classList.add('active');
                }, 300);
            } else {
                adminTab.classList.add('active');
            }
        }

        // Store active tab
        localStorage.setItem('activeTab', tab);
    };

    // ============================================
    // Password Toggle
    // ============================================
    window.togglePassword = function(inputId, button) {
        const input = document.getElementById(inputId);
        const icon = button.querySelector('i');

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    };

    // ============================================
    // Guest Mode
    // ============================================
    window.continueAsGuest = function() {
        showSuccessAnimation('Welcome Guest!', 'Entering store...', () => {
            window.location.href = 'Home.html';
        });
    };

    // ============================================
    // Show Signup (Demo)
    // ============================================
    window.showSignup = function() {
        alert('Sign up feature coming soon!\n\nFor demo purposes:\n\nCustomer Login:\nEmail: customer@hoodiestore.com\nPassword: customer123\n\nOR continue as guest to browse the store.');
    };

    // ============================================
    // Event Listeners
    // ============================================
    function setupEventListeners() {
        // Customer Login Form
        const customerForm = document.getElementById('customerLoginForm');
        customerForm.addEventListener('submit', handleCustomerLogin);

        // Admin Login Form
        const adminForm = document.getElementById('adminLoginForm');
        adminForm.addEventListener('submit', handleAdminLogin);

        // Check for saved active tab
        const savedTab = localStorage.getItem('activeTab');
        if (savedTab === 'admin') {
            window.switchTab('admin');
        }

        // Add enter key support
        document.getElementById('customerPassword').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                customerForm.dispatchEvent(new Event('submit'));
            }
        });

        document.getElementById('adminPassword').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                adminForm.dispatchEvent(new Event('submit'));
            }
        });
    }

    // ============================================
    // Customer Login Handler
    // ============================================
    function handleCustomerLogin(e) {
        e.preventDefault();

        const email = document.getElementById('customerEmail').value;
        const password = document.getElementById('customerPassword').value;
        const remember = document.getElementById('rememberCustomer').checked;
        const submitBtn = e.target.querySelector('.submit-btn');

        // Validate
        if (!email || !password) {
            showError('Please fill in all fields');
            return;
        }

        // Add loading state
        submitBtn.classList.add('loading');

        // Simulate authentication delay
        setTimeout(() => {
            // Check credentials (in production, this would be an API call)
            if (email === DEMO_CUSTOMER.email && password === DEMO_CUSTOMER.password) {
                // Valid login
                if (remember) {
                    localStorage.setItem('rememberedCustomer', email);
                }

                // Store login session
                sessionStorage.setItem('customerLoggedIn', 'true');
                sessionStorage.setItem('customerEmail', email);

                showSuccessAnimation('Welcome Back!', 'Loading your store...', () => {
                    window.location.href = 'Home.html';
                });
            } else {
                // Invalid credentials - for demo, allow any email/password
                submitBtn.classList.remove('loading');
                
                // Show info about demo credentials
                const proceed = confirm(
                    'Demo Mode:\n\n' +
                    'Valid Credentials:\n' +
                    'Email: customer@hoodiestore.com\n' +
                    'Password: customer123\n\n' +
                    'Or click OK to proceed anyway as a guest.'
                );

                if (proceed) {
                    sessionStorage.setItem('customerLoggedIn', 'true');
                    sessionStorage.setItem('customerEmail', email);
                    showSuccessAnimation('Welcome!', 'Entering store...', () => {
                        window.location.href = 'Home.html';
                    });
                }
            }
        }, 1500);
    }

    // ============================================
    // Admin Login Handler
    // ============================================
    function handleAdminLogin(e) {
        e.preventDefault();

        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        const remember = document.getElementById('rememberAdmin').checked;
        const submitBtn = e.target.querySelector('.submit-btn');

        // Validate
        if (!username || !password) {
            showError('Please fill in all fields');
            return;
        }

        // Add loading state
        submitBtn.classList.add('loading');

        // Simulate authentication delay
        setTimeout(() => {
            // Check credentials
            if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
                // Valid login
                if (remember) {
                    localStorage.setItem('rememberedAdmin', username);
                }

                // Store login session
                sessionStorage.setItem('hoodie_admin_logged', '1');

                showSuccessAnimation('Admin Access Granted!', 'Loading dashboard...', () => {
                    window.location.href = 'admin.html';
                });
            } else {
                // Invalid credentials
                submitBtn.classList.remove('loading');
                showError(
                    'Invalid credentials!\n\n' +
                    'Demo Credentials:\n' +
                    'Username: admin\n' +
                    'Password: admin123'
                );
            }
        }, 1500);
    }

    // ============================================
    // Success Animation
    // ============================================
    function showSuccessAnimation(message, subtext, callback) {
        const modal = document.getElementById('successModal');
        const messageEl = document.getElementById('successMessage');
        const subtextEl = document.getElementById('successSubtext');

        messageEl.textContent = message;
        subtextEl.textContent = subtext;

        modal.classList.add('active');

        // Redirect after animation
        setTimeout(() => {
            if (callback) callback();
        }, 2000);
    }

    // ============================================
    // Error Notification
    // ============================================
    function showError(message) {
        // Create error notification
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ef4444, #dc2626);
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(239, 68, 68, 0.4);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            max-width: 400px;
            display: flex;
            align-items: center;
            gap: 12px;
        `;

        errorDiv.innerHTML = `
            <i class="fas fa-exclamation-circle" style="font-size: 20px;"></i>
            <div style="white-space: pre-wrap;">${message}</div>
        `;

        document.body.appendChild(errorDiv);

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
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
        `;
        document.head.appendChild(style);

        // Remove after 4 seconds
        setTimeout(() => {
            errorDiv.style.animation = 'slideOutRight 0.3s ease-out forwards';
            style.textContent += `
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
            `;
            setTimeout(() => {
                document.body.removeChild(errorDiv);
                document.head.removeChild(style);
            }, 300);
        }, 4000);
    }

    // ============================================
    // Check Remembered Users
    // ============================================
    function checkRememberedUsers() {
        const rememberedCustomer = localStorage.getItem('rememberedCustomer');
        const rememberedAdmin = localStorage.getItem('rememberedAdmin');

        if (rememberedCustomer) {
            document.getElementById('customerEmail').value = rememberedCustomer;
            document.getElementById('rememberCustomer').checked = true;
        }

        if (rememberedAdmin) {
            document.getElementById('adminUsername').value = rememberedAdmin;
            document.getElementById('rememberAdmin').checked = true;
        }
    }

    // ============================================
    // Input Animations
    // ============================================
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });

        // Add floating label effect
        input.addEventListener('input', function() {
            if (this.value) {
                this.style.paddingTop = '20px';
                this.style.paddingBottom = '12px';
            } else {
                this.style.paddingTop = '16px';
                this.style.paddingBottom = '16px';
            }
        });
    });

})();
