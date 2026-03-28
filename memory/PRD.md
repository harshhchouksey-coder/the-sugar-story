# The Sugar Story - E-Commerce Platform PRD

## Original Problem Statement
Transform the existing static bakery website into a full-fledged, high-conversion e-commerce platform for "The Sugar Story" - a premium bakery in Bhopal.

## Product Overview
**Name:** The Sugar Story  
**Type:** E-Commerce Bakery Website  
**Tech Stack:** React (Frontend) + FastAPI (Backend) + MongoDB (Database)  
**Payment Gateway:** Razorpay (LIVE)

## Core Requirements

### Product Catalog
- 68 products across 8 categories (grouped to 54 display items after merging cake weight variants)
- Categories: Jar Cakes, Brownies, Tea Cakes, Muffins, Donuts, Cookies, Cakes, Cheesecakes
- Product details: name, price, description, image, weight, min quantity

### Product Ordering Logic
**A) Regular Products (Direct Order):**
- Jar Cakes, Brownies, Tea Cakes, Muffins, Donuts, Cookies
- Standard e-commerce flow: Add to Cart -> Checkout -> Pay
- No weight selector, just "Add to Cart"

**B) Cakes & Cheesecakes (Weight Selection):**
- Weight selector: ½ Kg (default), 1 Kg
- Price updates instantly on weight change
- Each weight variant is a separate DB product, merged in UI for clean UX

**C) Custom/Theme Cakes (Enquiry Flow):**
- Separate enquiry form at /custom-cake
- Shows "Get Quote" button with "CUSTOM" badge

### Cart & Checkout
- Sticky cart icon with item count
- Slide-out cart drawer with product details and weight info
- Cart stores weight per item, displays in pink text
- Delivery charge: ₹100 under ₹1000, FREE above ₹1000
- Cart persists via localStorage

### Payment
- Razorpay integration (LIVE keys)
- Supports: UPI, Card, Net Banking
- No Cash on Delivery

### Admin Panel
- Secure login (JWT authentication)
- Dashboard with stats, order management, enquiry management
- Custom cake enquiries tab

### Tracking
- Meta Pixel integration (ID: 2336772473466799)

## Implemented Features

### Backend
- [x] FastAPI server with all e-commerce endpoints
- [x] MongoDB integration with proper ObjectId handling
- [x] Product CRUD operations
- [x] Order creation with Razorpay integration
- [x] Payment verification endpoint
- [x] Admin authentication (JWT)
- [x] Custom cake enquiry endpoint
- [x] Health check endpoint (Kubernetes)

### Frontend
- [x] Landing page with hero, menu, best sellers
- [x] Shop page with category filtering and product grid
- [x] **Weight selectors** for Cakes/Cheesecakes (½ Kg, 1 Kg) with instant price update
- [x] **Product type labels**: CAKE (pink), JAR DESSERT (amber), category-based labels
- [x] **Prominent green "Add to Cart" buttons** (#2D6A4F gradient)
- [x] Theme Cake "Get Quote" with CUSTOM badge
- [x] Cart drawer with weight info display
- [x] Checkout with weight in order summary
- [x] Product Detail Page
- [x] Custom Cake Enquiry Page
- [x] Order success page
- [x] Admin dashboard (orders + enquiries)
- [x] Mobile-first responsive design
- [x] Meta Pixel tracking
- [x] No Emergent branding

## API Endpoints

### Public
- `GET /health` - Kubernetes health check
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get single product
- `GET /api/categories` - List categories
- `GET /api/delivery-settings` - Get delivery config
- `POST /api/orders/create` - Create Razorpay order
- `POST /api/orders/verify-payment` - Verify payment
- `POST /api/custom-cake-enquiry` - Submit custom cake enquiry

### Admin (Protected)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/orders` - List all orders
- `PUT /api/admin/orders/{id}/status` - Update order status
- `GET /api/admin/enquiries` - List enquiries
- `PUT /api/admin/enquiries/{id}/status` - Update enquiry status

## Credentials
- **Admin Email:** admin@thesugarstory.co.in
- **Admin Password:** SugarStory@2025
- **Razorpay:** LIVE keys configured

## Upcoming Tasks (Priority Order)

### P1 - Email Notifications
- [ ] Integrate Resend for order alert emails to orders@thesugarstory.co.in

### P2 - Enhancements
- [ ] Cart persistence improvements
- [ ] Admin: Add/Edit/Delete products with price updates
- [ ] Instagram feed integration
- [ ] PageSpeed optimization

### P3 - Future
- [ ] Customer order tracking
- [ ] SMS notifications
- [ ] Loyalty/rewards system

## Known Limitations
- Delivery restricted to Bhopal only
- No same-day delivery
- No Cash on Delivery
- Email notifications not yet implemented

## Change Log
- **Jan 2025**: Initial e-commerce build
- **Feb 2025**: Complete e-commerce rebuild (removed WhatsApp ordering, added product detail pages, custom cake enquiry)
- **Mar 2025**: UI/UX Enhancement (mobile optimization, offer banner, bestseller badges, Emergent branding removed, Meta Pixel added)
- **Mar 28, 2025**: Weight Selector & Product Logic Update
  - Grouped Cakes/Cheesecakes weight variants into single cards with ½ Kg / 1 Kg selector
  - Default weight: ½ Kg, price updates instantly on selection
  - Added product type labels (CAKE, JAR DESSERT, etc.)
  - Green "Add to Cart" buttons for prominence
  - Cart now stores and displays weight info
  - Checkout includes weight in order summary
  - All tests passing: 14/14 backend, 100% frontend (iteration_3)
