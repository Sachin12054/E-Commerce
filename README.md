# 🛍️ HoodieStore - Professional E-commerce Website

A modern, fully-functional e-commerce website built with HTML, CSS, and JavaScript featuring a unified login interface with beautiful animations and separate admin and customer experiences.

![HoodieStore Banner](https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=300&fit=crop)

## ✨ Features

### 🎨 Login Interface
- **Unified Login Page**: Single-screen login with sliding tab animations
- **Dual User Types**: Customer and Admin tabs with distinct themes
- **Professional Animations**:
  - Direction-aware slide transitions
  - Smooth tab switching with scale effects
  - Icon bounce animations
  - Glassmorphism design with backdrop blur
  - Animated gradient background
- **Customer Login**: Email/password authentication or guest mode
- **Admin Login**: Username/password with demo credentials display
- **Remember Me**: Persistent login sessions
- **Ultra-Compact Design**: Fits perfectly on single screen without scrolling
- **Fully Responsive**: Optimized for all screen sizes

### 🛒 Customer Features
- **Modern UI/UX**: Professional dark theme with gradient accents
- **Product Browsing**: Grid layout with detailed product cards
- **Search Functionality**: Real-time search across products, tags, and descriptions
- **Category Filters**: Filter products by category
- **Shopping Cart**: 
  - Slide-in cart sidebar
  - Add/remove items
  - Quantity adjustment
  - Real-time total calculation
- **Checkout Process**:
  - Complete checkout form
  - Multiple payment options (COD, Card, UPI)
  - Order summary
  - Success confirmation
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Stock Management**: Real-time stock availability display
- **Persistent Storage**: Cart data saved in browser localStorage

### 👨‍💼 Admin Features
- **Unified Login**: Login from main page (admin tab) - no separate login page needed
- **Direct Dashboard Access**: Redirects straight to dashboard after login
- **Secure Authentication**: Protected admin dashboard with session management
- **Dashboard Statistics**:
  - Total products count
  - Category count
  - Average price
  - Store status
- **Product Management (CRUD)**:
  - ➕ Add new products
  - ✏️ Edit existing products
  - 🗑️ Delete products
  - 🔍 Search products
- **Image Upload**:
  - Upload image files (with validation)
  - Use image URLs
  - Image preview before saving
  - Support for multiple formats (JPG, PNG, WebP)
  - File size validation (2MB max)
- **Data Export**: Export all products as JSON file
- **Real-time Updates**: Changes reflect immediately on customer page

## 🚀 Getting Started

### Installation

1. **Download/Clone the project** to your local machine
2. **Ensure all files are in the same folder**:
   ```
   E-commerce/
   ├── index.html (Unified Login - Main Entry Point)
   ├── Home.html (Customer Store)
   ├── admin.html (Admin Dashboard)
   ├── styles.css
   ├── script.js
   └── admin.js
   ```

3. **Open in Browser**:
   - **Start Here**: Open `index.html` (Unified Login Page)
     - **Customer Tab**: 
       - Login with email/password OR
       - Continue as guest
       - Redirects to Home.html (Store)
     - **Admin Tab**: 
       - Switch to Admin tab
       - Login with admin credentials
       - Redirects to admin.html (Dashboard)

### No Server Required! 🎉
This project runs entirely in the browser using localStorage for data persistence. No backend server or database setup needed for demo purposes.

## 🔐 Login Credentials

**Customer Login** (index.html - Customer Tab):
- **Email**: `customer@hoodiestore.com`
- **Password**: `customer123`
- **OR**: Click "Continue as Guest"

**Admin Login** (index.html - Admin Tab):
- **Username**: `admin`
- **Password**: `admin123`

💡 **Tip**: The login page remembers your last active tab, so if you logout from admin, it will automatically show the admin tab when you return.

⚠️ **Security Note**: These credentials are hardcoded for demo purposes only. For production, implement proper backend authentication with secure password hashing and JWT tokens.

## 📁 Project Structure

```
E-commerce/
│
├── index.html          # Unified Login Page (Entry Point)
│   ├── Customer Tab (Purple/Cyan theme)
│   │   ├── Email/Password login
│   │   └── Guest mode option
│   ├── Admin Tab (Orange/Red theme)
│   │   └── Username/Password login
│   ├── Sliding tab animations
│   ├── Glassmorphism design
│   └── Animated background
│
├── Home.html           # Customer storefront
│   ├── Product grid
│   ├── Search & filters
│   ├── Shopping cart
│   └── Checkout modal
│
├── admin.html          # Admin dashboard
│   ├── Statistics
│   ├── Product table
│   └── Product management modals
│
├── styles.css          # Comprehensive styling
│   ├── CSS variables
│   ├── Responsive design
│   ├── Dark theme
│   └── Animations
│
├── script.js           # Customer logic
│   ├── Product rendering
│   ├── Cart management
│   ├── Search & filter
│   └── Checkout process
│
├── admin.js            # Admin logic
│   ├── Authentication
│   ├── Product CRUD
│   ├── Image handling
│   └── Data export
│
└── README.md          # Documentation (this file)
```

## 🎨 Design Features

### Login Page Animations
- **Tab Switching**: Direction-aware slide animations (left/right based on movement)
- **Scale Effects**: Depth perception with scale(0.95) during transitions
- **Icon Bounce**: Icons animate when tab becomes active
- **Tab Indicator**: Smooth gliding indicator with color-coded shadows
- **Input Focus**: Lift effect with glow and icon scaling
- **Button Ripple**: Expanding ripple effect on hover
- **Loading States**: Spinner animation during authentication
- **Success Modal**: Animated checkmark with SVG stroke animation

### Color Scheme
- **Customer Theme**: Purple/Violet (#7c3aed) to Cyan (#06b6d4) gradient
- **Admin Theme**: Orange (#f59e0b) to Red (#dc2626) gradient
- **Background**: Dark Navy Gradient
- **Cards**: Dark with subtle borders
- **Text**: Light/White with muted variations

### UI Components
- ✅ Unified tabbed login interface with smooth transitions
- ✅ Glassmorphism cards with backdrop blur
- ✅ Professional gradient buttons with hover effects
- ✅ Direction-aware slide animations
- ✅ Smooth transitions and scale effects
- ✅ Card-based layouts with shadows
- ✅ Responsive grid systems
- ✅ Modal dialogs
- ✅ Slide-in sidebars
- ✅ Icon integration (Font Awesome 6.4.0)
- ✅ Empty states
- ✅ Loading states
- ✅ Animated background with floating shapes

## 💾 Data Storage

### LocalStorage Structure

**Products** (`hoodiestore_products`):
```json
[
  {
    "id": "prod_001",
    "title": "Classic Black Hoodie",
    "price": 1299,
    "category": "Classic",
    "tags": ["black", "classic", "unisex"],
    "desc": "Premium cotton blend hoodie...",
    "img": "https://...",
    "stock": 25
  }
]
```

**Cart** (`hoodiestore_cart`):
```json
[
  {
    "id": "prod_001",
    "title": "Classic Black Hoodie",
    "price": 1299,
    "img": "https://...",
    "qty": 2
  }
]
```

**Admin Auth** (`hoodiestore_admin_logged`):
```
localStorage: "true" when logged in
```

**Last Active Tab** (`lastTab`):
```
localStorage: "customer" or "admin" - remembers last selected tab
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

All layouts automatically adjust for optimal viewing on any device.

## 🔧 Customization

### Adding More Products
1. Login to admin panel
2. Click "Add Product"
3. Fill in product details
4. Upload image or paste URL
5. Click "Save Product"

### Changing Color Theme
Edit CSS variables in `styles.css`:
```css
:root {
    --primary: #7c3aed;      /* Change primary color */
    --secondary: #06b6d4;    /* Change secondary color */
    --dark: #0f172a;         /* Change background */
}
```

### Modifying Admin Credentials
Edit in `admin.js`:
```javascript
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};
```

## 🚀 Production Deployment

### For Real-World Use, You Should:

1. **Backend Implementation**:
   - Create REST API (Node.js/Express, Python/Django, etc.)
   - Implement proper authentication (JWT, OAuth)
   - Use database (MongoDB, PostgreSQL, MySQL)
   - Secure password hashing (bcrypt)

2. **Image Storage**:
   - Use cloud storage (AWS S3, Cloudinary, Firebase Storage)
   - Implement image optimization
   - CDN for faster delivery

3. **Security Enhancements**:
   - HTTPS/SSL certificates
   - Input validation and sanitization
   - CSRF protection
   - Rate limiting
   - SQL injection prevention

4. **Payment Integration**:
   - Stripe, PayPal, Razorpay
   - Secure payment processing
   - Order tracking system

5. **Additional Features**:
   - User registration/login
   - Order history
   - Product reviews
   - Wishlist
   - Email notifications
   - Analytics dashboard

## 🛠️ Technologies Used

- **HTML5**: Semantic markup with inline CSS and JavaScript for login page
- **CSS3**: Modern styling with variables, flexbox, grid, animations, glassmorphism
- **JavaScript (ES6+)**: Vanilla JS with modern features, async/await
- **CSS Animations**: Keyframe animations with cubic-bezier easing
- **Font Awesome 6.4.0**: Icon library
- **LocalStorage API**: Client-side data persistence
- **Google Fonts**: Inter font family

## 🌟 Key Highlights

✨ **Unified Login**: Single-page entry point with beautiful tab-based interface  
✨ **Professional Animations**: Direction-aware slides with scale effects  
✨ **No Dependencies**: Pure vanilla JavaScript, no frameworks required  
✨ **Fully Responsive**: Mobile-first design approach with ultra-compact layout  
✨ **Modern UI**: Glassmorphism, gradients, and smooth animations  
✨ **Complete CRUD**: Full create, read, update, delete functionality  
✨ **Image Handling**: Both file upload and URL support  
✨ **Real-time Updates**: Instant synchronization between admin and customer views  
✨ **Error Handling**: Proper validation and user feedback  
✨ **Session Persistence**: Remembers login state and last active tab  
✨ **Single Screen Fit**: Optimized to fit perfectly without scrolling  

## 📸 Screenshots

### Unified Login Page
- Beautiful tabbed interface with Customer and Admin options
- Smooth sliding animations between tabs
- Glassmorphism design with animated gradient background
- Ultra-compact, single-screen fit
- Color-coded themes for each user type

### Customer View
- Clean product grid with hover effects
- Slide-in shopping cart
- Complete checkout flow
- Responsive on all devices

### Admin Panel
- Direct access from unified login
- Statistics dashboard
- Product management table
- Add/Edit product modal with image upload

## 🐛 Known Limitations (Demo Version)

- ⚠️ LocalStorage limited to ~5-10MB
- ⚠️ Data lost on browser cache clear
- ⚠️ No actual payment processing
- ⚠️ Basic auth (not production-secure)
- ⚠️ Images stored as base64 (performance impact)
- ⚠️ No backend server
- ⚠️ No real-time multi-user sync

## 📝 License

This is a demo/educational project. Feel free to use, modify, and learn from it!

## 🤝 Contributing

This is a learning project, but suggestions are welcome!

## 📞 Support

For questions or issues with this demo project, please refer to the code comments or standard web development documentation.

## 🎓 Learning Resources

If you're learning from this project, here are related topics to explore:
- REST API development
- Database design
- Authentication & Authorization
- Payment gateway integration
- Cloud deployment (Netlify, Vercel, Heroku)
- Modern JavaScript frameworks (React, Vue, Angular)

---

**Built with ❤️ for learning and demonstration purposes**

*Note: This is a frontend-only demo. For production use, implement proper backend services, database, and security measures.*
