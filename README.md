# 🛍️ JANZO E-Commerce

> **Everything You Need, Delivered Faster.**
>
> A commercial-grade, multi-category hyper-local e-commerce web platform engineered with **React 19**, **TypeScript 5.7**, **Vite 6**, **Tailwind CSS 3.4**, and **Framer Motion 11**. Designed with 58 production-ready pages, persistent state management, gamified rewards, and a high-converting dark UI/UX system.

---

[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript 5.7](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 6](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS 3.4](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion 11](https://img.shields.io/badge/Framer_Motion-11.15-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-00C853?style=for-the-badge)](LICENSE)

---

## 📋 Table of Contents

- [1. Premium Project Title](#1-premium-project-title)
- [2. Short Professional Tagline](#2-short-professional-tagline)
- [3. Project Overview](#3-project-overview)
- [4. Why JANZO is Special](#4-why-janzo-is-special)
- [5. Key Highlights](#5-key-highlights)
- [6. Main Features](#6-main-features)
- [7. Complete User Experience](#7-complete-user-experience)
- [8. Pages & Routes Available (58 Pages)](#8-pages--routes-available-58-pages)
- [9. Core E-Commerce Functionality](#9-core-e-commerce-functionality)
- [10. UI/UX Highlights](#10-uiux-highlights)
- [11. Responsive & Mobile-First Design](#11-responsive--mobile-first-design)
- [12. Animation & Interaction Details](#12-animation--interaction-details)
- [13. Technology Stack](#13-technology-stack)
- [14. Architecture & Folder Structure](#14-architecture--folder-structure)
- [15. Component Architecture](#15-component-architecture)
- [16. State Management System](#16-state-management-system)
- [17. Data Structure & Domain Types](#17-data-structure--domain-types)
- [18. Image & Assets Management System](#18-image--assets-management-system)
- [19. Search, Filter & Sort Engine](#19-search-filter--sort-engine)
- [20. Cart, Wishlist, Compare & Checkout Pipeline](#20-cart-wishlist-compare--checkout-pipeline)
- [21. Authentication & Account Management](#21-authentication--account-management)
- [22. Performance Optimization](#22-performance-optimization)
- [23. Accessibility & Usability Considerations](#23-accessibility--usability-considerations)
- [24. Getting Started](#24-getting-started)
- [25. Installation Guide](#25-installation-guide)
- [26. Development Commands](#26-development-commands)
- [27. Production Build & Deployment](#27-production-build--deployment)
- [28. Customization Guide](#28-customization-guide)
- [29. Project Use Cases](#29-project-use-cases)
- [30. Business & Commercial Applications](#30-business--commercial-applications)
- [31. Future Engineering Roadmap](#31-future-engineering-roadmap)
- [32. Professional Competencies Demonstrated](#32-professional-competencies-demonstrated)
- [33. Live Demo](#33-live-demo)
- [34. GitHub Repository](#34-github-repository)
- [35. Developer Information](#35-developer-information)

---

## 1. Premium Project Title

### **JANZO E-Commerce**
*Next-Generation Hyper-Local & Multi-Category Retail Platform*

---

## 2. Short Professional Tagline

> *"Delivering modern web commerce with instant search, multi-faceted filtering, gamified rewards, and 58 complete user journeys powered by React 19 & TypeScript."*

---

## 3. Project Overview

**JANZO E-Commerce** is a full-featured, enterprise-ready digital store platform engineered to serve as a showcase for high-performance frontend architecture. Built from the ground up to solve modern retail requirements, JANZO combines traditional e-commerce capabilities (multi-category catalog, cart drawers, variant selection, checkout simulation, invoice generation) with hyper-local quick-commerce features (fast 15-minute delivery badges, location pickers, live order tracking).

The project spans **58 distinct routes**, covering every phase of the customer lifecycle—from promotional flash sales and spin-the-wheel reward mini-games to vendor seller dashboards, admin inventory managers, and printable digital invoices.

```
                    ┌─────────────────────────────────────────┐
                    │            JANZO FRONTEND               │
                    │   React 19 + TypeScript + Vite 6        │
                    └────────────────────┬────────────────────┘
                                         │
        ┌────────────────────────────────┼────────────────────────────────┐
        │                                │                                │
┌───────▼────────┐              ┌────────▼────────┐              ┌────────▼────────┐
│  SHOPPER HUB   │              │ ENGAGEMENT HUB  │              │ MANAGEMENT HUB  │
│ 58 Pages       │              │ Reward Coins    │              │ Vendor & Admin  │
│ Multi-Catalog  │              │ Scratch Cards   │              │ Dashboards      │
│ Quick Checkout │              │ Fortune Wheel   │              │ Analytics       │
└────────────────┘              └─────────────────┘              └─────────────────┘
```

---

## 4. Why JANZO is Special

Unlike basic portfolio prototypes or superficial UI templates, **JANZO E-Commerce** provides a cohesive end-to-end shopping simulation:

1. **Massive Scope (58 Complete Pages)**: Covers main storefront, category portals, comparative shopping, multi-step checkout, interactive gamification, account self-service, vendor center, and admin portals.
2. **Persistent Context Architecture**: All interactions—cart items, wishlist favorites, product comparison queues, wallet balances, coin redemptions, saved delivery addresses, active promo codes, and notification read states—persist seamlessly across sessions via `localStorage` sync.
3. **Interactive Mini-Games**: Integrated HTML5 canvas scratch cards and physics-inspired fortune wheels designed to boost customer retention and reward coin accumulation.
4. **Hyper-Local Quick-Commerce Native**: Built-in location switcher (e.g., Madurai default), fast delivery flags, minimum free shipping thresholds, and tracking steps mimic real-world instant delivery services.
5. **Zero Component Placeholders**: Every route renders functional components, real-time reactive state updates, and formatted price/discount logic.

---

## 5. Key Highlights

| Feature Category | Implementation Details |
| :--- | :--- |
| **Catalog Depth** | 40+ structured categories (Electronics, Mobiles, Fashion, Grocery, Skincare, Home Decor, Books, Gaming, etc.) |
| **Product Comparison** | Side-by-side spec comparisons for up to 4 products simultaneously |
| **Gamification Engine** | Interactive Canvas Scratch Card + 8-slot Fortune Wheel with real wallet credit |
| **Checkout & Invoicing** | Multi-step address selection, payment gateway simulator, and auto-generated printable invoices (`/invoice/:orderId`) |
| **Vendor & Admin Tools** | Seller Dashboard (`/seller-dashboard`), Platform Admin (`/admin`), and Analytics Engine (`/analytics`) |
| **Design Aesthetics** | Custom dark mode palette (`#0B0F17`), emerald green branding (`#00C853`), glassmorphism cards, and Framer Motion spring physics |

---

## 6. Main Features

- 🔍 **Real-Time Live Search**: Instant multi-attribute keyword filter matching titles, categories, and tags.
- 🗂️ **Multi-Faceted Filtering**: Filter catalog by price range, star rating, brand, availability, delivery speed, discount tier, color, and size.
- 🛒 **Slide-Out Cart Drawer**: Quick cart drawer available from any header button with instant subtotal and free shipping progress indicator.
- ⚡ **Flash Sale Timers**: Synchronized countdown clocks for urgent deals and timed discounts.
- 💰 **Janzo Wallet & Coins**: Reward system with transaction logs (`/wallet`), welcome bonuses, and coin redemption during checkout.
- 🎟️ **Promo Code Validator**: Real-time coupon application engine handling percentage and flat discounts (`/coupons`).
- 🚚 **Visual Order Tracker**: Step-by-step order lifecycle viewer (Confirmed → Packed → Shipped → Out for Delivery → Delivered).
- 📍 **Address Manager**: Save, edit, and select default delivery locations across multiple addresses.
- 💬 **Live Chat Simulator**: Interactive customer care widget for real-time query resolution (`/live-chat`).
- 🔔 **Notification Center**: Real-time toast popups and centralized notification drawer with read/unread tracking.

---

## 7. Complete User Experience

```
[ Visitor Lands on Home ]
           │
           ├──► Explore Hero Slider / Flash Sales / Categories
           │
           ├──► Search Product / Filter Catalog (`/products` / `/search`)
           │
           ├──► Quick View / Product Detail Page (`/product/:id`)
           │      ├── Add to Cart / Add to Wishlist
           │      └── Add to Compare Queue (`/compare`)
           │
           ├──► Play Rewards Game (`/spin-wheel` / `/scratch-card`) ──► Earn Coins
           │
           ├──► Open Cart Drawer / Cart Page (`/cart`) ──► Apply Coupon Code
           │
           ├──► Multi-Step Checkout (`/checkout`) ──► Select Address & Payment
           │
           └──► Order Confirmation (`/order-success`) ──► Track Order & Print Invoice (`/invoice/:id`)
```

---

## 8. Pages & Routes Available (58 Pages)

All 58 routes are defined and mapped in `src/App.tsx`:

| Category | Route Path | Description |
| :--- | :--- | :--- |
| **Main** | `/` | Home page featuring hero banner, category pills, flash sales, top brands, & testimonials |
| **Product & Catalog** | `/categories` | Main category listing grid |
| | `/category/:slug` | Sub-category catalog with dynamic filters |
| | `/products` | Master product catalog page with view mode toggles (Grid/List) |
| | `/product/:id` | Detailed product view with gallery, specs, stock status, reviews, & recommendations |
| | `/search` | Global search query result page |
| | `/brands` | Brand index listing partner brands |
| | `/brand/:slug` | Specific brand storefront with product filter |
| **Shopping & Commerce** | `/cart` | Full shopping cart page with quantity controls & order summary |
| | `/wishlist` | Saved favorite items catalog |
| | `/compare` | Side-by-side product specification comparison table (up to 4 items) |
| | `/checkout` | Order review and address selection workflow |
| | `/payment` | Payment gateway interface (UPI, Card, NetBanking, COD, Wallet) |
| | `/order-success` | Order completion screen with summary and tracking shortcut |
| | `/order-failed` | Graceful error state with order retry capabilities |
| **Orders & Account** | `/orders` | Historical order list with status filters |
| | `/track-order` | Visual progress tracker for active shipments |
| | `/invoice/:orderId` | Printable commercial invoice with itemized breakdown & tax calculations |
| | `/profile` | Customer account summary dashboard |
| | `/edit-profile` | Personal details update form |
| | `/addresses` | Saved delivery addresses manager with default setting |
| | `/payment-methods` | Saved payment credentials manager |
| | `/wallet` | Digital wallet balance and coin transaction ledger |
| | `/notifications` | Notification history drawer with filter controls |
| **Deals & Marketing** | `/offers` | Curated discount deals and seasonal promotions |
| | `/coupons` | Available promo code list with one-click code copy |
| | `/gift-cards` | Store gift voucher purchasing & balance checker |
| | `/flash-sale` | Limited-time deal showcase with countdown timer |
| | `/todays-deals` | Daily discounted inventory showcase |
| | `/trending` | Hot & trending product catalog |
| | `/best-sellers` | Top customer-rated product listing |
| | `/new-arrivals` | Recently added inventory items |
| **Gamification & Rewards** | `/rewards` | Rewards catalog & coin balance redemption portal |
| | `/scratch-card` | HTML5 interactive canvas scratch card game |
| | `/spin-wheel` | Interactive wheel of fortune game with coin rewards |
| | `/refer-earn` | Referral link & invitation code sharing hub |
| **Authentication** | `/login` | Customer login portal |
| | `/register` | New account signup form |
| | `/forgot-password` | Account recovery workflow |
| | `/otp` | Multi-factor phone/email verification screen |
| **Customer Support & Info** | `/help` | Customer service self-help center |
| | `/faq` | Categorized interactive accordion FAQ |
| | `/contact` | Customer support contact form with location details |
| | `/live-chat` | Interactive support chat widget |
| | `/blog` | E-commerce blog feed and news |
| | `/blog/:id` | Full blog article reading view |
| | `/about` | Company background, team vision, & core values |
| | `/privacy` | Legal privacy policy document |
| | `/terms` | Standard terms and conditions |
| | `/refund` | Refund policy & return authorization info |
| | `/shipping` | Shipping SLAs and delivery guidelines |
| | `/cancellation` | Order cancellation policies |
| | `/location` | Store location selector & regional availability checker |
| **Dashboards & Portals** | `/seller-dashboard` | Merchant portal for order management & inventory analytics |
| | `/admin` | Main platform admin dashboard with metrics |
| | `/analytics` | Real-time analytics visualizer for revenue, traffic, & conversion rate |
| | `/coming-soon` | Promotional teaser page for upcoming features |
| | `*` | Custom 404 page with redirect options |

---

## 9. Core E-Commerce Functionality

- **Dynamic Cart Computation**: Auto-calculates subtotal, applies tax/free delivery logic (free shipping over ₹499), and computes coupon discounts.
- **Product Variant Selection**: Configurable product sizes, color pickers, and quantity adjusters.
- **Wishlist Synchronization**: One-click heart toggle with toast confirmations and instant cross-header count updates.
- **Product Spec Matrix**: Structured specification tables (Display, Battery, Storage, Weight, Materials) for technical comparisons.
- **Dynamic Stock Indicators**: Stock warning badges ("Only 3 left in stock", "In Stock", "Fast Delivery").

---

## 10. UI/UX Highlights

- 🌙 **Modern Dark Interface**: Designed around deep tones (`#0B0F17` / `#111827`) paired with vivid emerald green (`#00C853`) brand highlights.
- ✨ **Glassmorphic Components**: Semi-transparent card backdrops (`backdrop-blur-md`) with soft borders.
- 🏷️ **Status Badges**: Custom color-coded badges for deal tags (`Flash Sale`, `Trending`, `Best Seller`, `New`).
- 🔔 **Toast Notification Engine**: Non-intrusive bottom-right toast alerts for all system events.
- 📱 **Sticky Action Bar**: Mobile bottom nav for fast thumb access to Home, Search, Cart, Wishlist, and Profile.

---

## 11. Responsive & Mobile-First Design

JANZO is constructed using a grid and flexbox layout architecture built with Tailwind CSS breakpoints (`sm`, `md`, `lg`, `xl`, `2xl`).

- **Desktop Layout**: Expanded top navigation header with category megamenu, full search bar, side filters, and multi-column grid layouts.
- **Tablet Layout**: Collapsible sidebar filters in slide-over drawers, adaptive grids (2-to-3 columns).
- **Mobile Layout**: Native-feeling mobile app shell with top announcement ticker, touch-friendly touch targets, slide-out hamburger menu, slide-up cart drawer, and bottom navigation bar.

---

## 12. Animation & Interaction Details

Powered by **Framer Motion 11**:

- **Page Transitions**: Smooth opacity fades and upward slide motions during route shifts.
- **Hero Slider**: Auto-advancing banner carousel with smooth spring transitions and manual slide controls.
- **Cart Drawer**: Spring-physics slide-in drawer from the right edge with background dimming.
- **Micro-Interactions**: Button scale effects on hover/tap, icon pulse animations, badge shimmer effects, and star rating animations.
- **Confetti Engine**: Native canvas confetti bursts triggered on order placement and scratch card rewards.

---

## 13. Technology Stack

### Core Technologies

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **React** | `^19.0.0` | Core UI library using concurrent features & modern hooks |
| **TypeScript** | `^5.7.2` | Type-safe code architecture across domain models & state |
| **Vite** | `^6.0.5` | Next-generation build tool & instant dev server |
| **Tailwind CSS** | `^3.4.17` | Utility-first CSS framework with custom design tokens |
| **Framer Motion** | `^11.15.0` | Animation engine for fluid UI transitions |
| **Lucide React** | `^0.469.0` | Modern, lightweight icon suite |
| **React Router DOM** | `^6.28.1` | Client-side page routing engine |

---

## 14. Architecture & Folder Structure

```
Janzo-e-commerce/
├── public/
│   ├── favicon.svg
│   └── images/               # Structured webp image assets
├── src/
│   ├── components/           # Reusable UI component modules
│   │   ├── home/             # Home section components (Hero, FlashSale, etc.)
│   │   ├── layout/           # Global shell (Header, Footer, CartDrawer, BottomNav)
│   │   ├── products/         # Product cards, grids, image galleries, QuickView
│   │   └── ui/               # Design primitives (Button, Modal, Toast, Badge, etc.)
│   ├── config/               # App configuration & environment constants
│   ├── constants/            # Business logic constants (thresholds, icons)
│   ├── contexts/             # Global StoreContext & state provider
│   ├── data/                 # Seed data (products, categories, brands, coupons)
│   ├── hooks/                # Custom React hooks (useLocalStorage, timers)
│   ├── pages/                # 58 page components mapping to application routes
│   ├── services/             # Helper services (date formatting, calculation utils)
│   ├── styles/               # Global CSS & Tailwind imports (index.css)
│   ├── types/                # TypeScript domain models and interfaces
│   ├── utils/                # Utility helpers (formatters, image URL generators)
│   ├── App.tsx               # Central route controller & router configuration
│   ├── main.tsx              # Application entry point & DOM mount
│   └── vite-env.d.ts         # Vite TypeScript declarations
├── index.html                # HTML5 root file with meta & Google Fonts
├── package.json              # Project scripts & dependency manifests
├── postcss.config.js         # PostCSS plugins setup
├── tailwind.config.js        # Custom Tailwind design tokens & themes
├── tsconfig.json             # TypeScript compiler settings & alias mappings (`@/*`)
└── vercel.json               # Vercel SPA routing deployment config
```

---

## 15. Component Architecture

The component hierarchy is structured cleanly according to responsibility separation:

```
[ App Shell ]
  └── Layout Component (<Layout />)
       ├── AnnouncementBar
       ├── Header (Logo, SearchBar, LocationPicker, Navigation, CartTrigger)
       ├── MobileMenu (Slide-out navigation drawer)
       ├── SplashScreen (App loading sequence)
       ├── Main Content Outlet (<Routes />)
       │    └── Active Page View Component (e.g. <ProductDetails />, <Cart />)
       ├── CartDrawer (Global persistent cart panel)
       ├── Toast Container (Global notification popups)
       ├── BackToTop (Floating scroll utility)
       ├── BottomNavigation (Mobile application bar)
       └── Footer (Site directory, legal links, newsletter signup, payment icons)
```

---

## 16. State Management System

JANZO utilizes a centralized React Context engine (`StoreContext.tsx`) coupled with custom persistent storage hooks (`useLocalStorage.ts`).

### State Domains Managed Centrally

```typescript
interface StoreState {
  user: User | null;                // User auth session
  cart: CartItem[];                 // Shopping cart items & quantities
  wishlist: string[];               // Product ID wishlist array
  compare: string[];                // Up to 4 product IDs for comparison
  appliedCoupon: Coupon | null;     // Active promo discount object
  walletBalance: number;            // Janzo wallet currency balance
  rewardCoins: number;              // Accumulated reward coins count
  transactions: Transaction[];      // History of wallet debits & credits
  addresses: Address[];             // User address book
  orders: Order[];                  // Placed order records
  notifications: Notification[];    // User alerts & read status
  recentlyViewed: string[];         // Recently visited product IDs
  toasts: Toast[];                  // Active UI toast messages
}
```

State changes automatically recalculate:
- `cartCount`: Total item units in cart.
- `cartSubtotal`: Sum price of items.
- `deliveryFee`: ₹0 if subtotal ≥ ₹499, else ₹49.
- `checkoutTotal`: Subtotal + delivery fee - coupon discount.

---

## 17. Data Structure & Domain Types

Core domain models are fully typed in `src/types/index.ts`:

- **Product Interface**: ID, title, brand, category, subcategory, pricing (MRP vs sale price), discount %, rating, review count, stock quantity, delivery ETA, return policy, technical specs array, highlights list, color variants, size variants, tags, and promotional flags (`isFeatured`, `isFlashSale`, `isBestSeller`).
- **Category Interface**: Slug, name, icon identifier, image banner, subcategories list, product count, and theme color.
- **Order Interface**: Order ID (`ZYN-XXXXX`), itemized list, fulfillment status (`Confirmed` → `Delivered`), order timestamp, total breakdown, address reference, and tracking milestone steps.

---

## 18. Image & Assets Management System

JANZO incorporates a resilient image handling system defined in `src/utils/images.ts`:

1. **Local Self-Hosted WebP Assets**: Direct references to high-performance WebP images located in `public/images/`.
2. **Deterministic Fallbacks**: If a specific local asset is missing, the image helper dynamically generates structured Unsplash fallback URLs matching product categories to ensure zero broken image states.
3. **Optimized Gallery Views**: Multi-angle image list support per product for gallery previews and quick-view modals.

---

## 19. Search, Filter & Sort Engine

### Filtering Pipeline (`/products` & `/search`)

1. **Category & Sub-Category Matching**: Filters catalog based on URL parameters or user selection.
2. **Multi-Select Facets**: Filter by Brand, Price Range Slider (₹0 - ₹1,50,000), Star Ratings (1★ to 5★), and Discount Tiers (10% to 50%+).
3. **Feature Toggles**: In-Stock Only, Fast 15-Min Delivery Only, Free Shipping Only.
4. **Sorting Modes**:
   - `popularity` (Most Popular)
   - `price-low` (Price: Low to High)
   - `price-high` (Price: High to Low)
   - `rating` (Customer Rating)
   - `discount` (Biggest Discount)
   - `newest` (Newest Arrivals)

---

## 20. Cart, Wishlist, Compare & Checkout Pipeline

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│   Add to Cart   │ ────► │   Cart Drawer   │ ────► │    Cart Page    │
│  (One-Click)    │       │ (Quick Preview) │       │ (Coupon Apply)  │
└─────────────────┘       └─────────────────┘       └────────┬────────┘
                                                             │
┌─────────────────┐       ┌─────────────────┐                │
│ Order Success   │ ◄──── │ Payment Gateway │ ◄──────────────┘
│ & Invoice Print │       │ (Simulated Pay) │      (Checkout Step)
└─────────────────┘       └─────────────────┘
```

1. **Cart Management**: Add items from grid, modal, or detail page. Update quantities or remove items with real-time total updates.
2. **Wishlist Sync**: Bookmark products with single-click heart toggles.
3. **Compare Drawer**: Select up to 4 items and view side-by-side spec comparison tables at `/compare`.
4. **Checkout & Payment**: Select shipping address from saved list, pick payment method (UPI, Credit/Debit Card, NetBanking, COD, Wallet), and confirm order with instant summary generation.

---

## 21. Authentication & Account Management

- **Authentication Flow**: Mock authentication engine handling Login (`/login`), Signup (`/register`), Password Reset (`/forgot-password`), and OTP Verification (`/otp`).
- **Profile Hub**: Manage user info, avatar, joined date, saved delivery addresses (`/addresses`), payment options (`/payment-methods`), and view total order history (`/orders`).
- **Janzo Wallet**: Digital store wallet credited with ₹250 welcome bonus and rewards earned through games.

---

## 22. Performance Optimization

- **Vite 6 Fast HMR**: Instant module hot-reloading for rapid development.
- **Route-Based Code Splitting**: Optimized package bundles via React Router.
- **Tree-Shakable Lucide Icons**: Import only icons required by the component tree to minimize JavaScript footprint.
- **Memoized Calculations**: Context state calculations wrapped in React `useMemo` and `useCallback` to eliminate unnecessary re-renders.

---

## 23. Accessibility & Usability Considerations

- **Semantic HTML5**: Native use of `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` elements.
- **Interactive Focus States**: Visible focus rings for keyboard navigation accessibility.
- **Color Contrast**: Designed in compliance with WCAG AAA standards for high legibility on dark backgrounds.
- **ARIA Labeling**: Screen-reader friendly aria labels on icon buttons and action triggers.

---

## 24. Getting Started

### Prerequisites

- **Node.js**: Version `20.x` or `24.x` recommended
- **Package Manager**: `npm` (v10+)

---

## 25. Installation Guide

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/janarthanan-react/Janzo-e-commerce.git
   cd Janzo-e-commerce
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

---

## 26. Development Commands

Start the local development server with Vite hot-reloading:

```bash
npm run dev
```

The application will be accessible locally at `http://localhost:5173`.

---

## 27. Production Build & Deployment

### Create Production Bundle

```bash
npm run build
```

This compiles optimized production assets into the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Vercel Deployment

The project includes a pre-configured `vercel.json` for single-page application routing. Deploy directly using the Vercel CLI:

```bash
vercel
```

---

## 28. Customization Guide

### Changing Brand Colors

Modify the custom theme extensions in `tailwind.config.js`:

```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      brand: {
        500: '#00C853', // Primary Janzo Green
        600: '#00A844',
      }
    }
  }
}
```

### Adding New Products & Categories

Edit seed files inside `src/data/`:
- `src/data/products.ts`: Add new product objects following the `Product` type.
- `src/data/categories.ts`: Register new category slugs and icons.

---

## 29. Project Use Cases

- 🛍️ **E-Commerce Storefront**: Ready-to-adapt template for multi-vendor or single-brand online stores.
- ⚡ **Hyper-Local Grocery & Quick-Commerce**: Platform for instant delivery services requiring location-based inventory.
- 🏢 **Enterprise Portfolio Showcase**: Ideal case-study project demonstrating high-level React 19 architecture to clients and technical recruiters.

---

## 30. Business & Commercial Applications

JANZO E-Commerce is structured so it can be converted into a live production SaaS product or custom enterprise web app by connecting the frontend context methods (`placeOrder`, `login`, `applyCoupon`) to backend API endpoints (Node.js, Express, PostgreSQL, Supabase, or Firebase).

---

## 31. Future Engineering Roadmap

- 🔄 **Real Backend Integration**: Connect REST/GraphQL APIs with Node.js & Supabase.
- 💳 **Stripe & Razorpay Payment SDK Integration**: Replace payment simulation with live payment gateway webhooks.
- 🌐 **Internationalization (i18n)**: Multi-language & multi-currency support.
- 📱 **PWA Support**: Offline caching and Web Push notifications for mobile users.

---

## 32. Professional Competencies Demonstrated

This repository demonstrates the following software engineering skill sets:

- ✅ **Architecting Large-Scale React Applications**: Structuring 58 routes without clutter or code duplication.
- ✅ **Type Safety Mastery**: Strict TypeScript definitions for domain entities and global state.
- ✅ **Advanced State Management**: Synchronizing reactive global context with browser storage.
- ✅ **High-End UI/UX Design**: Building custom glassmorphic interfaces with smooth animation physics.
- ✅ **E-Commerce Domain Mastery**: Comprehensive understanding of retail flows, promotional mechanics, checkout funnels, and customer retention tools.

---

## 33. Live Demo

- **Live Site**: [JANZO E-Commerce Live](https://github.com/janarthanan-react/Janzo-e-commerce)
- **Deployment Status**: Configured for Vercel SPA hosting.

---

## 34. GitHub Repository

- **Repository**: [github.com/janarthanan-react/Janzo-e-commerce](https://github.com/janarthanan-react/Janzo-e-commerce.git)
- **Clone URL**: `https://github.com/janarthanan-react/Janzo-e-commerce.git`

---

## 35. Developer Information

**Janarthanan**
*Senior Frontend & React Specialist*

- **GitHub**: [@janarthanan-react](https://github.com/janarthanan-react)
- **Role Focus**: React 19, TypeScript, Frontend Architecture, E-Commerce Engineering

---

<p align="center">
  <b>JANZO E-Commerce</b> • Crafted with Precision & Attention to Detail
</p>
