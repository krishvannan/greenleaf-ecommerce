# 🌿 GreenLeaf Botanical Plant Shop

A modern botanical plant e-commerce website with a modular frontend, 16:9 cinematic visual hero, curated botanical collection explorer, and a production-ready Express backend architecture.

---

## 📁 Project Architecture

```
GreenLeaf/
│
├── frontend/                               # Complete Client-Side Application
│   ├── index.html                          # Homepage with 16:9 Hero & Categories
│   ├── plants.html                         # Full Plant Catalog & Filters
│   ├── categories.html                     # Signature Botanical Categories Explorer
│   ├── product.html                        # Product Detail, Image Gallery & Care
│   ├── about.html                          # About GreenLeaf & Impact Stats
│   ├── contact.html                        # Customer Care & Inquiry Form
│   ├── cart.html                           # Shopping Cart & Pricing Breakdown
│   ├── checkout.html                       # Address Form & Payment Gateway Select
│   ├── confirmation.html                   # Order Confirmation & Tracking
│   ├── orders.html                         # Order History & Receipts
│   ├── wishlist.html                       # Saved Plant Favorites
│   ├── login.html                          # Customer Login
│   ├── register.html                       # Customer Registration
│   ├── account.html                        # User Profile Dashboard
│   │
│   └── assets/
│       ├── images/
│       │   ├── banners/                    # Hero & promotional banners
│       │   └── plants/                     # Dedicated 8-plant image hierarchy
│       │       ├── flowering-plants/
│       │       │   ├── sunflower-plant/    # main.jpg, gallery-1, gallery-2, thumb
│       │       │   └── rose-plant/
│       │       ├── indoor-plants/
│       │       │   ├── money-plant/
│       │       │   └── monstera-deliciosa/
│       │       ├── outdoor-plants/
│       │       │   ├── hibiscus-plant/
│       │       │   └── snake-plant/
│       │       └── succulents/
│       │           ├── aloe-vera/
│       │           └── jade-plant/
│       │
│       ├── css/
│       │   ├── style.css                   # Global tokens, buttons & base layout
│       │   ├── header.css                  # Sticky navigation, search, and badges
│       │   ├── hero.css                    # Cinematic 16:9 full-width hero banner
│       │   ├── products.css                # Product cards, grid, and details
│       │   ├── categories.css              # Botanical category cards & overlays
│       │   ├── about.css                   # About page layout & statistics
│       │   ├── contact.css                 # Forms, checkout, and cart layout
│       │   └── responsive.css              # Tablet, mobile, and bottom nav queries
│       │
│       └── js/
│           ├── products.js                 # 8 core botanical plants catalog
│           ├── categories.js               # Category collection generator
│           ├── cart.js                     # Cart state, math, and quantity logic
│           ├── wishlist.js                 # Wishlist favorites and badge sync
│           ├── search.js                   # Live autocompletion search
│           ├── auth.js                     # User registration, login, and orders
│           ├── details.js                  # Product details, care specs & gallery
│           └── app.js                      # Core bootstrap, layout injector & router
│
├── backend/                                # Production-Ready Express API Server
│   ├── server.js                           # Express entry point & route mounting
│   ├── config/
│   │   └── database.js                     # Database abstraction & connection
│   ├── routes/
│   │   ├── productRoutes.js                # /api/products
│   │   ├── categoryRoutes.js               # /api/categories
│   │   ├── cartRoutes.js                   # /api/cart
│   │   ├── wishlistRoutes.js               # /api/wishlist
│   │   ├── authRoutes.js                   # /api/auth
│   │   └── orderRoutes.js                  # /api/orders
│   ├── controllers/
│   │   ├── productController.js            # Product retrieval, search, filter
│   │   ├── categoryController.js           # Category queries & plant counts
│   │   ├── cartController.js               # Cart calculation & items
│   │   ├── wishlistController.js           # Wishlist toggles & storage
│   │   ├── authController.js               # User auth, register, login
│   │   └── orderController.js              # Order creation & history
│   ├── models/
│   │   ├── Product.js                      # Product ORM/ODM Schema
│   │   ├── Category.js                     # Category Schema
│   │   ├── User.js                         # User Schema
│   │   ├── Cart.js                         # Cart Schema
│   │   ├── Wishlist.js                     # Wishlist Schema
│   │   └── Order.js                        # Order Schema
│   ├── middleware/
│   │   ├── authMiddleware.js               # Token authorization guard
│   │   └── errorMiddleware.js              # 404 and global error handlers
│   ├── services/
│   │   └── productService.js               # Business logic & data provider
│   └── data/
│       └── products.json                   # Central 8-product JSON dataset
│
├── .env                                    # Environment variables
├── .env.example                            # Template environment variables
├── .gitignore                              # Git exclusions
├── package.json                            # Scripts & dependencies
└── README.md                               # Project documentation
```

---

## 🪴 The 8 Botanical Plants

The product catalog features exactly 8 curated botanical species:

1. **Sunflower Plant** — *Flowering Plants* (`assets/images/plants/flowering-plants/sunflower-plant/`)
2. **Rose Plant** — *Flowering Plants* (`assets/images/plants/flowering-plants/rose-plant/`)
3. **Money Plant** — *Indoor Plants* (`assets/images/plants/indoor-plants/money-plant/`)
4. **Monstera Deliciosa** — *Indoor Plants* (`assets/images/plants/indoor-plants/monstera-deliciosa/`)
5. **Hibiscus Plant** — *Outdoor Plants* (`assets/images/plants/outdoor-plants/hibiscus-plant/`)
6. **Snake Plant** — *Outdoor Plants* (`assets/images/plants/outdoor-plants/snake-plant/`)
7. **Aloe Vera** — *Succulents* (`assets/images/plants/succulents/aloe-vera/`)
8. **Jade Plant** — *Succulents* (`assets/images/plants/succulents/jade-plant/`)

Each plant includes `main.jpg`, `gallery-1.jpg`, `gallery-2.jpg`, and `thumbnail.jpg`.

---

## 🚀 Quick Start

### 1. Run Frontend Directly
Open `frontend/index.html` in any modern web browser or live server. All features, image assets, navigation, cart, wishlist, search, and checkout work out of the box with zero dependencies.

### 2. Run with Node / Express Server
```bash
# Install dependencies
npm install

# Start the full-stack server
npm start
```
Open [http://localhost:5000](http://localhost:5000) in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/products` | Get all products (supports `?category=`, `?search=`, `?sort=`) |
| `GET` | `/api/products/:id` | Get single product by ID or slug |
| `GET` | `/api/categories` | Get all categories with product counts |
| `GET` | `/api/categories/:slug` | Get single category with its products |
| `GET` | `/api/cart` | Get cart items & calculated total |
| `POST` | `/api/cart` | Add product to cart |
| `POST` | `/api/wishlist/toggle` | Toggle product in wishlist |
| `POST` | `/api/auth/register` | Register new user account |
| `POST` | `/api/auth/login` | Log in existing user |
| `POST` | `/api/orders` | Place new order |
| `GET` | `/api/health` | API server health check |
