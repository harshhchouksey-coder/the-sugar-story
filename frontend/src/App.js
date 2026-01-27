import React from "react";
import { Helmet } from "react-helmet";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import ShopPage from "./pages/ShopPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CustomCakeEnquiryPage from "./pages/CustomCakeEnquiryPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import CartDrawer from "./components/CartDrawer";
import ShopHeader from "./components/ShopHeader";

// Protected Route Component
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--cream)' }}>
        <div className="w-8 h-8 border-4 border-[#C4956A] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return children;
}

// Layout for Shop pages
function ShopLayout({ children }) {
  return (
    <>
      <ShopHeader />
      {children}
      <CartDrawer />
    </>
  );
}

function App() {
  return (
    <div className="App">
      <Helmet>
        <title>The Sugar Story | Best Online Bakery in Bhopal for Cakes & Desserts</title>
        <meta name="description" content="Order cakes, jar desserts, brownies, cookies & cheesecakes online in Bhopal. Premium homemade bakery by Ex-Taj Chef. Secure payments, free delivery on orders above ₹1000." />
        <meta name="keywords" content="online bakery in bhopal, best bakery in bhopal, cake delivery bhopal, order desserts online bhopal, jar cakes bhopal, custom cakes bhopal, brownies bhopal, cheesecakes bhopal, birthday cakes bhopal, theme cakes bhopal, premium bakery bhopal, homemade desserts bhopal, valentine cakes bhopal, gift hampers bhopal" />
        <meta property="og:title" content="The Sugar Story | Premium Online Bakery in Bhopal" />
        <meta property="og:description" content="Order premium homemade desserts online. Crafted with expertise by Ex Taj Chef. Secure payment & scheduled delivery across Bhopal. Free delivery on orders above ₹1000!" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://thesugarstory.co.in" />
        <meta property="og:site_name" content="The Sugar Story" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Sugar Story | Best Online Bakery in Bhopal" />
        <meta name="twitter:description" content="Order premium homemade cakes, brownies, cheesecakes & more. Crafted by Ex Taj Chef. Secure payments & free delivery on ₹1000+." />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="The Sugar Story" />
        <meta name="geo.region" content="IN-MP" />
        <meta name="geo.placename" content="Bhopal" />
        <link rel="canonical" href="https://thesugarstory.co.in" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Bakery",
              "name": "The Sugar Story",
              "description": "Premium online bakery in Bhopal offering jar cakes, brownies, cheesecakes, cookies, donuts and custom theme cakes. Crafted with expertise by an Ex Taj Chef. Order online with secure payment.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Bhopal",
                "addressRegion": "Madhya Pradesh",
                "addressCountry": "IN"
              },
              "telephone": "+917906759188",
              "url": "https://thesugarstory.co.in",
              "sameAs": [
                "https://instagram.com/thesugar_story"
              ],
              "servesCuisine": "Desserts, Cakes, Bakery Items",
              "priceRange": "₹₹",
              "paymentAccepted": "UPI, Credit Card, Debit Card, Net Banking",
              "currenciesAccepted": "INR",
              "areaServed": {
                "@type": "City",
                "name": "Bhopal"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Bakery Menu",
                "itemListElement": [
                  {"@type": "Offer", "itemOffered": {"@type": "Product", "name": "Jar Cakes"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Product", "name": "Brownies"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Product", "name": "Cheesecakes"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Product", "name": "Cookies"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Product", "name": "Custom Cakes"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Product", "name": "Valentine Hampers"}}
                ]
              }
            }
          `}
        </script>
      </Helmet>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              
              {/* Shop Routes */}
              <Route path="/shop" element={
                <ShopLayout>
                  <ShopPage />
                </ShopLayout>
              } />
              <Route path="/product/:productId" element={
                <ShopLayout>
                  <ProductDetailPage />
                </ShopLayout>
              } />
              <Route path="/custom-cake" element={
                <ShopLayout>
                  <CustomCakeEnquiryPage />
                </ShopLayout>
              } />
              <Route path="/checkout" element={
                <ShopLayout>
                  <CheckoutPage />
                </ShopLayout>
              } />
              <Route path="/order-success/:orderId" element={
                <ShopLayout>
                  <OrderSuccessPage />
                </ShopLayout>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin/dashboard" element={
                <ProtectedRoute>
                  <AdminDashboardPage />
                </ProtectedRoute>
              } />
              <Route path="/admin/orders" element={
                <ProtectedRoute>
                  <AdminDashboardPage />
                </ProtectedRoute>
              } />
              <Route path="/admin/products" element={
                <ProtectedRoute>
                  <AdminDashboardPage />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
