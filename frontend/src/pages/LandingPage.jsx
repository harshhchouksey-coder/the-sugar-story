import React, { useState, useEffect } from 'react';
import { Menu, X, ChefHat, Cake, Gift, Instagram, MapPin, MessageCircle, ArrowRight, Check, Heart } from 'lucide-react';
import { brandInfo, trustBadges, navLinks, valentineHampers, bestSellers } from '../data/mock';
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

  return (
    <>
      <header className={`header py-4 px-4 lg:px-8 ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-max flex items-center justify-between">
          <a href="#home" className="font-serif text-xl lg:text-2xl font-semibold" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--chocolate)' }}>
            The Sugar Story
          </a>
          
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium transition-colors hover:text-[#C4956A]" 
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="flex items-center gap-3">
            <a 
              href={brandInfo.whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:flex btn-whatsapp text-sm"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <a 
              href={brandInfo.instagramLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm font-medium transition-all hover:scale-105"
              style={{ borderColor: '#E1306C', color: '#E1306C' }}
            >
              <Instagram size={18} />
              Instagram
            </a>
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
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <div className="flex flex-col gap-3 mt-4">
          <a href={brandInfo.whatsappLink} className="btn-whatsapp text-center">
            <MessageCircle size={18} /> Order on WhatsApp
          </a>
          <a href={brandInfo.instagramLink} className="btn-secondary text-center" style={{ borderColor: '#E1306C', color: '#E1306C' }}>
            <Instagram size={18} /> Follow on Instagram
          </a>
        </div>
      </div>
    </>
  );
};

// Hero Section
const HeroSection = () => (
  <section id="home" className="hero-section pt-24 lg:pt-32">
    <div className="section-padding container-max relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-fadeInUp">
          <span className="badge badge-gold mb-6 inline-block">
            Premium Bakery in Bhopal
          </span>
          <h1 className="mb-6" style={{ color: 'var(--chocolate)' }}>
            Premium Homemade Desserts in Bhopal
          </h1>
          <p className="text-lg lg:text-xl mb-8" style={{ color: 'var(--text-secondary)' }}>
            {brandInfo.subTagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#menu" className="btn-primary text-lg px-8">
              View Menu <ArrowRight size={20} />
            </a>
            <a href={brandInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-lg px-8">
              <MessageCircle size={20} /> Order on WhatsApp
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {trustBadges.map((badge, index) => {
              const IconComponent = iconMap[badge.icon];
              return (
                <div key={index} className="trust-badge">
                  {IconComponent && <IconComponent size={20} />}
                  <span>{badge.text}</span>
                </div>
              );
            })}
          </div>
          
          <p className="flex items-center justify-center gap-2 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
            <MapPin size={16} style={{ color: 'var(--caramel)' }} />
            {brandInfo.deliveryNote}
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Valentine Hampers Section
const ValentineSection = () => (
  <section id="valentine" className="section-padding" style={{ background: 'linear-gradient(180deg, var(--blush) 0%, var(--cream) 100%)' }}>
    <div className="container-max">
      <div className="section-title">
        <span className="badge badge-rose mb-4 inline-block">
          <Heart size={14} className="inline mr-1" /> Limited Time
        </span>
        <h2>Valentine Special Hampers</h2>
        <p>Perfect gifting hampers for your loved ones. Pre-order recommended.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {valentineHampers.map((hamper, index) => (
          <div key={hamper.id} className="hamper-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="p-6">
              <span className="badge badge-rose text-xs mb-4 inline-block">{hamper.badge}</span>
              <h4 className="mb-2" style={{ color: 'var(--chocolate)' }}>{hamper.name}</h4>
              <p className="price text-2xl mb-4">₹{hamper.price}</p>
              
              <ul className="space-y-2 mb-6">
                {hamper.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--caramel)' }} />
                    {item}
                  </li>
                ))}
              </ul>
              
              <a href={brandInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center text-sm">
                Order Now
              </a>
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

// Best Sellers Section
const BestSellersSection = () => (
  <section className="section-padding bg-cream">
    <div className="container-max">
      <div className="section-title">
        <h2>Our Best Sellers</h2>
        <p>Loved by hundreds of dessert enthusiasts across Bhopal</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {bestSellers.map((product, index) => (
          <div key={product.id} className="product-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="product-card-image">
              <Cake size={64} style={{ color: 'var(--caramel)', opacity: 0.6 }} />
            </div>
            <div className="p-6">
              <h4 className="mb-1" style={{ color: 'var(--chocolate)' }}>{product.name}</h4>
              <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>{product.description}</p>
              <div className="flex items-center justify-between">
                <p className="price text-xl">Starting ₹{product.price}</p>
                <a href={brandInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2 px-4">
                  Order
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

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
