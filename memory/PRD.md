# The Sugar Story - E-Commerce Platform PRD

## Original Problem Statement
Transform the existing static bakery website into a full-fledged, high-conversion e-commerce platform for "The Sugar Story" - a premium bakery in Bhopal.

## Product Overview
**Name:** The Sugar Story  
**Type:** E-Commerce Bakery Website  
**Tech Stack:** React (Frontend) + FastAPI (Backend) + MongoDB (Database)  
**Payment Gateway:** Razorpay (LIVE)  
**Email Service:** Resend

## Core Requirements

### Product Catalog
- 68 products across 8 categories (grouped to 54 display items after merging cake weight variants)
- Categories: Jar Cakes, Brownies, Tea Cakes, Muffins, Donuts, Cookies, Cakes, Cheesecakes

### Product Ordering Logic
**A) Regular Products (Direct Order):**
- Jar Cakes, Brownies, Tea Cakes, Muffins, Donuts, Cookies
- Standard e-commerce flow: Add to Cart -> Checkout -> Pay
- No weight selector, just "Add to Cart"

**B) Cakes & Cheesecakes (Weight Selection):**
- Weight selector: ½ Kg, 1 Kg (default: 1 Kg)
- Price updates instantly on weight change
- Each weight variant is a separate DB product, merged in UI

**C) Custom/Theme Cakes (Enquiry Flow):**
- Enquiry form at /custom-cake, "Get Quote" button with "CUSTOM" badge

### Cart & Checkout
- Slide-out cart drawer with weight info display
- Delivery charge: ₹100 under ₹1000, FREE above ₹1000
- Cart persists via localStorage

### Payment
- Razorpay (LIVE keys) - UPI, Card, Net Banking
- No Cash on Delivery

### Email Notifications (Resend)
- Order confirmation emails on payment verification
- Custom cake enquiry notifications
- Test email endpoint for admin
- Currently using testing mode (emails to shalusingh121094@gmail.com)
- Domain verification needed for orders@thesugarstory.co.in

### Admin Panel
- JWT authenticated dashboard with orders, enquiries, stats
- Test email endpoint: POST /api/admin/test-email

### Tracking
- Meta Pixel (ID: 2336772473466799)

## Implemented Features

### Backend
- [x] FastAPI with all e-commerce endpoints
- [x] MongoDB with proper ObjectId handling
- [x] Razorpay integration (LIVE)
- [x] Admin JWT authentication
- [x] Custom cake enquiry endpoint
- [x] **Resend email notifications** (orders + enquiries)
- [x] Health check endpoint

### Frontend
- [x] Landing page with hero, menu, best sellers
- [x] Shop page with category filtering
- [x] **Weight selectors** for Cakes/Cheesecakes (½ Kg, 1 Kg, default 1 Kg)
- [x] **Product type labels**: CAKE (pink), JAR DESSERT (amber), etc.
- [x] **Prominent green "Add to Cart" buttons**
- [x] Cart drawer with weight info
- [x] Checkout with weight in order summary
- [x] Mobile-first responsive design
- [x] Meta Pixel tracking, no Emergent branding

## API Endpoints

### Public
- `GET /health` - Kubernetes health check
- `GET /api/products` - List products
- `GET /api/products/{id}` - Single product
- `GET /api/categories` - List categories
- `GET /api/delivery-settings` - Delivery config
- `POST /api/orders/create` - Create Razorpay order
- `POST /api/orders/verify-payment` - Verify payment + send email
- `POST /api/custom-cake-enquiry` - Submit enquiry + send email

### Admin (Protected)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard` - Stats
- `GET /api/admin/orders` - Orders list
- `PUT /api/admin/orders/{id}/status` - Update order status
- `GET /api/admin/enquiries` - Enquiries list
- `PUT /api/admin/enquiries/{id}/status` - Update enquiry status
- `POST /api/admin/test-email` - Test email notification

## Credentials
- **Admin:** admin@thesugarstory.co.in / SugarStory@2025
- **Razorpay:** LIVE keys configured
- **Resend:** API key configured (testing mode)

## Upcoming Tasks

### P1
- [ ] Verify domain in Resend for production emails to orders@thesugarstory.co.in

### P2
- [ ] Admin product management (add/edit/delete/prices)
- [ ] Cart persistence improvements
- [ ] Instagram feed integration

### P3
- [ ] Customer order tracking
- [ ] PageSpeed optimization
- [ ] SMS notifications

## Change Log
- **Jan 2025**: Initial e-commerce build
- **Feb 2025**: Complete rebuild (WhatsApp removal, product details, custom cake enquiry)
- **Mar 2025**: UI/UX enhancement (mobile optimization, Meta Pixel, branding removal)
- **Mar 28, 2025**: Weight selectors + product labels + cart integration (100% tests pass)
- **Mar 28, 2025**: Resend email integration (order + enquiry notifications), default weight changed to 1 Kg
