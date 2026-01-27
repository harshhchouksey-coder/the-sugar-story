import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChefHat, Cake, Gift, Instagram, MapPin, MessageCircle, ArrowRight, Check, Heart, Sparkles, Star, ShoppingBag } from 'lucide-react';
import { brandInfo, trustBadges, navLinks, valentineHampers, bestSellers, images } from '../data/mock';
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
    window.open(brandInfo.whatsappLink, '_blank');
  };

  const handleInstagramClick = () => {
    window.open(brandInfo.instagramLink, '_blank');
  };

  return (
    <>
      <header className={`header py-4 px-4 lg:px-8 ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-max flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C4956A] to-[#A67B5B] flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <span className="font-serif text-xl lg:text-2xl font-semibold" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--chocolate)' }}>
              The Sugar Story
            </span>
          </a>
          
          <nav className="hidden lg:flex items-center gap-8">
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
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handleWhatsAppClick}
              className="hidden md:flex btn-whatsapp text-sm shadow-lg shadow-green-500/20 hover:shadow-green-500/30"
            >
              <MessageCircle size={18} />
              WhatsApp
            </button>
            <button 
              onClick={handleInstagramClick}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 text-white shadow-lg"
              style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
            >
              <Instagram size={18} />
              Instagram
            </button>
            <button 
              className="lg:hidden p-2" 
              onClick={() => setMobileMenuOpen(true)}
              style={{ color: 'var(--chocolate)' }}
            >
              <Menu size={24} />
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
          <button onClick={handleWhatsAppClick} className="btn-whatsapp text-center justify-center w-full">
            <MessageCircle size={18} /> Order on WhatsApp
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
    <section id="home" className="hero-section pt-20 lg:pt-24 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${images.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#FDF8F3] via-[#F5EDE3] to-[#E8DDD1]" style={{ opacity: 0.95 }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-gradient-to-br from-[#D4A574]/20 to-transparent blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-gradient-to-tr from-[#E8B4A4]/20 to-transparent blur-3xl" />
      
      <div className="section-padding container-max relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="animate-fadeInUp">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6" 
                style={{ background: 'linear-gradient(135deg, #C4956A, #D4A574)', color: 'white' }}>
                <Sparkles size={16} />
                Premium Bakery in Bhopal
              </span>
              
              <h1 className="mb-6 leading-tight" style={{ color: 'var(--chocolate)' }}>
                Premium Homemade 
                <span className="block" style={{ background: 'linear-gradient(135deg, #C4956A, #A67B5B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Desserts in Bhopal
                </span>
              </h1>
              
              <p className="text-lg lg:text-xl mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {brandInfo.subTagline}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <Link 
                  to="/shop" 
                  className="btn-primary text-lg px-8 shadow-lg shadow-[#C4956A]/30 hover:shadow-[#C4956A]/50"
                  data-testid="hero-shop-now-btn"
                >
                  <ShoppingBag size={20} /> Shop Now
                </Link>
                <a href="#menu" className="btn-secondary text-lg px-8 border-2 border-[#C4956A] hover:bg-[#C4956A]/10 rounded-full flex items-center gap-2 justify-center font-medium transition-all" style={{ color: 'var(--chocolate)' }}>
                  View Menu <ArrowRight size={20} />
                </a>
              </div>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6">
                {trustBadges.map((badge, index) => {
                  const IconComponent = iconMap[badge.icon];
                  return (
                    <div key={index} className="trust-badge backdrop-blur-sm" style={{ background: 'rgba(255,255,255,0.8)' }}>
                      {IconComponent && <IconComponent size={18} />}
                      <span className="font-medium">{badge.text}</span>
                    </div>
                  );
                })}
              </div>
              
              <p className="flex items-center justify-center lg:justify-start gap-2 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={16} style={{ color: 'var(--caramel)' }} />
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
  );
};

// Valentine Hampers Section with Images
const ValentineSection = () => {
  const handleWhatsAppOrder = (hamperName) => {
    const message = `Hi! I would like to order the ${hamperName} from The Sugar Story.`;
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="valentine" className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #F5E1DC 0%, var(--cream) 100%)' }}>
      {/* Decorative Hearts */}
      <div className="absolute top-10 left-10 opacity-10">
        <Heart size={80} fill="#E8B4A4" color="#E8B4A4" />
      </div>
      <div className="absolute bottom-20 right-20 opacity-10">
        <Heart size={60} fill="#E8B4A4" color="#E8B4A4" />
      </div>

      <div className="container-max relative z-10">
        <div className="section-title">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
            style={{ background: 'linear-gradient(135deg, #E8B4A4, #C4956A)', color: 'white' }}>
            <Heart size={16} fill="white" /> Limited Time
          </span>
          <h2>Valentine Special Hampers</h2>
          <p>Perfect gifting hampers for your loved ones. Pre-order recommended.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valentineHampers.map((hamper, index) => (
            <div key={hamper.id} className="group animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="hamper-card h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={hamper.image} 
                    alt={`${hamper.name} - Valentine gift in Bhopal`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ background: hamper.badge === 'Best Seller' ? 'linear-gradient(135deg, #25D366, #128C7E)' : hamper.badge === 'Premium' ? 'linear-gradient(135deg, #C4956A, #A67B5B)' : 'linear-gradient(135deg, #E8B4A4, #D4A574)' }}>
                    {hamper.badge}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="mb-2 text-lg" style={{ color: 'var(--chocolate)', fontFamily: 'Cormorant Garamond, serif' }}>{hamper.name}</h4>
                  <p className="price text-2xl font-bold mb-4" style={{ color: 'var(--caramel-dark)' }}>₹{hamper.price}</p>
                  
                  <ul className="space-y-2 mb-5 flex-1">
                    {hamper.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#25D366' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => handleWhatsAppOrder(hamper.name)}
                    className="btn-primary w-full justify-center text-sm group-hover:shadow-lg transition-shadow"
                  >
                    <MessageCircle size={16} /> Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <p className="text-center mt-8 text-sm" style={{ color: 'var(--text-muted)' }}>
          *Final hamper items may vary slightly based on availability.
        </p>
      </div>
    </section>
  );
};

// Best Sellers Section with Premium Cards
const BestSellersSection = () => {
  const handleWhatsAppOrder = (productName) => {
    const message = `Hi! I would like to order ${productName} from The Sugar Story.`;
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="section-padding bg-cream relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gradient-to-bl from-[#D4A574]/10 to-transparent blur-3xl" />

      <div className="container-max relative z-10">
        <div className="section-title">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
            style={{ background: 'linear-gradient(135deg, #D4A574, #C4956A)', color: 'white' }}>
            <Star size={16} fill="white" /> Customer Favorites
          </span>
          <h2>Our Best Sellers</h2>
          <p>Loved by hundreds of dessert enthusiasts across Bhopal</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((product, index) => (
            <div key={product.id} className="group animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="product-card h-full flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={`${product.name} - Best dessert in Bhopal`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Quick Order Button on Hover */}
                  <button 
                    onClick={() => handleWhatsAppOrder(product.name)}
                    className="absolute bottom-4 left-4 right-4 btn-whatsapp justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                  >
                    <MessageCircle size={16} /> Quick Order
                  </button>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="mb-1 text-lg" style={{ color: 'var(--chocolate)', fontFamily: 'Cormorant Garamond, serif' }}>{product.name}</h4>
                  <p className="text-sm mb-3 flex-1" style={{ color: 'var(--text-muted)' }}>{product.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="price text-xl font-bold">Starting ₹{product.price}</p>
                    <button 
                      onClick={() => handleWhatsAppOrder(product.name)}
                      className="lg:hidden btn-primary text-sm py-2 px-4"
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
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
      <ValentineSection />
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
