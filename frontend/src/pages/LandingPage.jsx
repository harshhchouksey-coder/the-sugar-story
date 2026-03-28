import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChefHat, Cake, Gift, Instagram, MapPin, MessageCircle, ArrowRight, Check, Heart, Sparkles, Star, ShoppingBag } from 'lucide-react';
import { brandInfo, trustBadges, navLinks, bestSellers, images } from '../data/mock';
import { MenuSection, CakesSection, CheesecakesSection, OffersSection, CustomOrdersSection, OrderSection, InstagramSection, TestimonialsSection, FAQSection, ContactSection, Footer, FloatingButtons } from './Sections';

const iconMap = {
  ChefHat: ChefHat,
  Cake: Cake,
  Gift: Gift
};

// Header Component
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppClick = () => {
    // WhatsApp for enquiries only, not ordering
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent('Hi! I have a question about The Sugar Story.')}`, '_blank');
  };

  const handleInstagramClick = () => {
    window.open(brandInfo.instagramLink, '_blank');
  };

  return (
    <>
      <header className={`header py-3 md:py-4 px-4 lg:px-8 top-8 ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-max flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-[#C4956A] to-[#A67B5B] flex items-center justify-center">
              <Sparkles size={16} className="text-white md:w-5 md:h-5" />
            </div>
            <span className="font-serif text-lg md:text-xl lg:text-2xl font-semibold" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--chocolate)' }}>
              The Sugar Story
            </span>
          </a>
          
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium transition-all hover:text-[#C4956A] relative group" 
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C4956A] transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>
          
          <div className="flex items-center gap-2 md:gap-3">
            <Link 
              to="/shop"
              className="btn-primary text-xs md:text-sm px-3 md:px-4 py-2 md:py-2.5 shadow-lg shadow-[#C4956A]/20"
              data-testid="header-shop-btn"
            >
              <ShoppingBag size={16} />
              <span className="hidden sm:inline">Shop Now</span>
            </Link>
            <button 
              onClick={handleInstagramClick}
              className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition-all hover:scale-105 text-white shadow-lg"
              style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
            >
              <Instagram size={16} />
              <span className="hidden lg:inline">Instagram</span>
            </button>
            <button 
              className="lg:hidden p-2" 
              onClick={() => setMobileMenuOpen(true)}
              style={{ color: 'var(--chocolate)' }}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button 
          className="absolute top-6 right-6 p-2"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X size={28} style={{ color: 'var(--chocolate)' }} />
        </button>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C4956A] to-[#A67B5B] flex items-center justify-center">
            <Sparkles size={24} className="text-white" />
          </div>
          <span className="font-serif text-2xl font-semibold" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--chocolate)' }}>
            The Sugar Story
          </span>
        </div>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <div className="flex flex-col gap-3 mt-6 w-full max-w-xs">
          <Link 
            to="/shop" 
            onClick={() => setMobileMenuOpen(false)} 
            className="btn-primary text-center justify-center w-full"
          >
            <ShoppingBag size={18} /> Shop Now
          </Link>
          <button onClick={handleWhatsAppClick} className="btn-whatsapp text-center justify-center w-full">
            <MessageCircle size={18} /> Enquiries
          </button>
          <button 
            onClick={handleInstagramClick} 
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-medium w-full"
            style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
          >
            <Instagram size={18} /> Follow on Instagram
          </button>
        </div>
      </div>
    </>
  );
};

// Hero Section with Premium Design
const HeroSection = () => {
  return (
    <>
      {/* Offer Banner */}
      <div className="offer-banner fixed top-0 left-0 right-0 z-[1001]">
        🎉 <span className="font-semibold">10% OFF</span> on your first order! Use code: <span className="font-bold">SWEET10</span>
      </div>
      
      <section id="home" className="hero-section pt-28 md:pt-24 lg:pt-28 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${images.hero})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#FDF8F3] via-[#F5EDE3] to-[#E8DDD1]" style={{ opacity: 0.95 }} />
        </div>

        {/* Decorative Elements - Hidden on mobile for performance */}
        <div className="hidden md:block absolute top-20 right-10 w-72 h-72 rounded-full bg-gradient-to-br from-[#D4A574]/20 to-transparent blur-3xl" />
        <div className="hidden md:block absolute bottom-20 left-10 w-96 h-96 rounded-full bg-gradient-to-tr from-[#E8B4A4]/20 to-transparent blur-3xl" />
        
        <div className="section-padding container-max relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="animate-fadeInUp">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6" 
                  style={{ background: 'linear-gradient(135deg, #C4956A, #D4A574)', color: 'white' }}>
                  <Sparkles size={14} className="md:w-4 md:h-4" />
                  Premium Bakery in Bhopal
                </span>
                
                <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-4 md:mb-6 leading-tight font-serif" style={{ color: 'var(--chocolate)' }}>
                  Premium Homemade 
                  <span className="block" style={{ background: 'linear-gradient(135deg, #C4956A, #A67B5B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Desserts in Bhopal
                  </span>
                </h1>
                
                <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0" style={{ color: 'var(--text-secondary)' }}>
                  {brandInfo.subTagline}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start mb-6 md:mb-10">
                  <Link 
                    to="/shop" 
                    className="btn-primary text-base md:text-lg px-6 md:px-8 shadow-lg shadow-[#C4956A]/30 hover:shadow-[#C4956A]/50 active:scale-95 transition-transform"
                    data-testid="hero-shop-now-btn"
                  >
                    <ShoppingBag size={18} /> Order Now
                  </Link>
                  <a href="#menu" className="btn-secondary text-base md:text-lg px-6 md:px-8 border-2 border-[#C4956A] hover:bg-[#C4956A]/10 rounded-full flex items-center gap-2 justify-center font-medium transition-all" style={{ color: 'var(--chocolate)' }}>
                    View Menu <ArrowRight size={18} />
                  </a>
                </div>
                
                {/* Delivery Highlights - Mobile optimized */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-3 mb-4 md:mb-6">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full shadow-sm">
                    <span className="text-green-500">✓</span>
                    <span className="text-xs md:text-sm font-medium" style={{ color: 'var(--chocolate)' }}>Fresh Baked Daily</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full shadow-sm">
                    <span className="text-green-500">✓</span>
                    <span className="text-xs md:text-sm font-medium" style={{ color: 'var(--chocolate)' }}>Free Delivery ₹1000+</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full shadow-sm">
                    <span className="text-green-500">✓</span>
                    <span className="text-xs md:text-sm font-medium" style={{ color: 'var(--chocolate)' }}>100% Eggless Options</span>
                  </div>
                </div>
                
                <p className="flex items-center justify-center lg:justify-start gap-2 text-xs md:text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                  <MapPin size={14} style={{ color: 'var(--caramel)' }} />
                  {brandInfo.deliveryNote}
                </p>
              </div>
            </div>

          {/* Right - Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative animate-float">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={images.hero} 
                  alt="Premium desserts in Bhopal - The Sugar Story"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              
              {/* Floating Card 1 */}
              <div className="absolute -left-8 top-20 bg-white rounded-2xl p-4 shadow-xl animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img src={images.brownie1} alt="Brownie" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: 'var(--chocolate)' }}>Chocolate Brownie</p>
                    <p className="text-xs" style={{ color: 'var(--caramel)' }}>Starting ₹250</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Card 2 */}
              <div className="absolute -right-4 bottom-24 bg-white rounded-2xl p-4 shadow-xl animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} size={16} fill="#D4A574" color="#D4A574" />
                    ))}
                  </div>
                  <span className="text-sm font-medium" style={{ color: 'var(--chocolate)' }}>500+ Orders</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Hero Image */}
      <div className="lg:hidden px-4 pb-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl mx-auto max-w-sm">
          <img 
            src={images.hero} 
            alt="Premium desserts in Bhopal - The Sugar Story"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 text-white">
              <div className="flex -space-x-1">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} size={14} fill="white" color="white" />
                ))}
              </div>
              <span className="text-sm font-medium">500+ Happy Customers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

// Best Sellers Section - eCommerce Product Grid
const BestSellersSection = () => {
  const [selectedWeights, setSelectedWeights] = useState({}); // Default weight is 1 Kg
  
  const weightOptions = [
    { label: '0.5 Kg', value: 0.5, multiplier: 1 },
    { label: '1 Kg', value: 1, multiplier: 1.8 },
    { label: '2 Kg', value: 2, multiplier: 3.5 }
  ];

  // Default weight is 1 Kg

  // Determine if product is a cake (needs weight selection)
  const isCakeProduct = (name) => {
    const cakeKeywords = ['cake', 'cheesecake', 'bento'];
    return cakeKeywords.some(keyword => name.toLowerCase().includes(keyword));
  };

  const getPrice = (product) => {
    if (isCakeProduct(product.name)) {
      const weight = selectedWeights[product.id] || 1;
      const option = weightOptions.find(w => w.value === weight);
      return Math.round(product.price * (option?.multiplier || 1));
    }
    return product.price;
  };

  return (
    <section className="py-8 md:py-12 px-4" style={{ background: 'var(--cream)' }}>
      <div className="container-max">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-serif" style={{ color: 'var(--chocolate)' }}>
              🔥 Bestsellers
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Most loved by our customers</p>
          </div>
          <Link to="/shop" className="text-sm font-medium flex items-center gap-1" style={{ color: 'var(--caramel)' }}>
            View All <ArrowRight size={16} />
          </Link>
        </div>
        
        {/* Product Grid - eCommerce Style */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {bestSellers.map((product, index) => {
            const isCake = isCakeProduct(product.name);
            return (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all">
                {/* Product Image */}
                <Link to="/shop" className="block relative">
                  <div className="aspect-square overflow-hidden bg-gray-50">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {/* Product Type Label */}
                  <span className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded-full ${
                    isCake 
                      ? 'bg-pink-100 text-pink-700' 
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {isCake ? '🎂 Cake' : '🍮 Jar Dessert'}
                  </span>
                  {/* Bestseller Badge */}
                  <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold text-white rounded-full"
                    style={{ background: 'linear-gradient(135deg, #FF6B6B, #EE5A5A)' }}>
                    BEST
                  </span>
                </Link>
                
                {/* Product Info */}
                <div className="p-4">
                  {/* Product Name */}
                  <h3 className="font-semibold text-sm md:text-base mb-2 line-clamp-1" style={{ color: 'var(--chocolate)' }}>
                    {product.name}
                  </h3>
                  
                  {/* Price */}
                  <p className="text-xl md:text-2xl font-bold mb-3" style={{ color: 'var(--caramel-dark)' }}>
                    ₹{getPrice(product)}
                    {!isCake && product.description && (
                      <span className="text-xs font-normal ml-1" style={{ color: 'var(--text-muted)' }}>each</span>
                    )}
                  </p>
                  
                  {/* Weight Selector - Only for Cakes */}
                  {isCake && (
                    <div className="flex gap-1.5 mb-4">
                      {weightOptions.map(opt => (
                        <button
                          key={opt.value}
                          onClick={() => setSelectedWeights({...selectedWeights, [product.id]: opt.value})}
                          className={`flex-1 py-2 text-xs font-semibold rounded-lg border-2 transition-all ${
                            (selectedWeights[product.id] || 1) === opt.value
                              ? 'border-[#C4956A] bg-[#C4956A] text-white'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {/* Add to Cart Button - More Prominent */}
                  <Link
                    to="/shop"
                    className="w-full py-3 md:py-3.5 text-sm font-bold text-white rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md hover:shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #C4956A, #A67B5B)' }}
                  >
                    <ShoppingBag size={18} /> Add to Cart
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <BestSellersSection />
      <MenuSection />
      <CakesSection />
      <CheesecakesSection />
      <OffersSection />
      <CustomOrdersSection />
      <OrderSection />
      <InstagramSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
