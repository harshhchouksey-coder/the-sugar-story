import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Instagram, Tag, Truck, Gift, Star, Clock, Check, MapPin, Send, Quote, ChevronRight, Sparkles, Heart, Phone, ShoppingBag, Cake } from 'lucide-react';
import { brandInfo, menuCategories, cakes, cheesecakes, offers, testimonials, faqs, instagramPosts } from '../data/mock';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

// Full Menu Section with Category Images - Links to Shop
export const MenuSection = () => (
  <section id="menu" className="section-padding relative overflow-hidden" style={{ background: 'var(--cream-dark)' }}>
    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[var(--cream)] to-transparent" />
    
    <div className="container-max relative z-10">
      <div className="section-title">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
          style={{ background: 'linear-gradient(135deg, #C4956A, #D4A574)', color: 'white' }}>
          <Sparkles size={16} /> Full Menu
        </span>
        <h2>Complete Dessert Menu with Prices</h2>
        <p>Prices are in INR. All items available for online order.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {Object.entries(menuCategories).map(([key, category], index) => (
          <div key={key} className="menu-category animate-fadeInUp group" style={{ animationDelay: `${index * 0.1}s` }}>
            {/* Category Header with Image */}
            <div className="flex items-center gap-4 mb-6">
              {category.image && (
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
                  <img src={category.image} alt={category.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div>
                <span className="text-2xl">{category.emoji}</span>
                <h3 className="text-xl font-semibold" style={{ color: 'var(--chocolate)', fontFamily: 'Cormorant Garamond, serif' }}>{category.title}</h3>
              </div>
            </div>
            
            {category.note && (
              <p className="text-sm mb-4 p-3 rounded-xl border" style={{ background: 'var(--cream)', color: 'var(--text-muted)', borderColor: 'var(--beige)' }}>
                {category.note}
              </p>
            )}
            
            <div className="space-y-1">
              {category.items.map((item, i) => (
                <div key={i} className="menu-item group/item">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {item.name}
                      {item.weight && <span className="text-xs ml-1 font-normal" style={{ color: 'var(--text-muted)' }}>({item.weight})</span>}
                    </span>
                  </div>
                  <span className="price font-bold">₹{item.price}</span>
                </div>
              ))}
            </div>
            
            {/* Order Button for each category */}
            <Link 
              to="/shop"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
              style={{ color: 'var(--caramel)' }}
            >
              Order {category.title} <ChevronRight size={16} />
            </Link>
          </div>
        ))}
      </div>
      
      {/* CTA to Shop */}
      <div className="text-center mt-10">
        <Link to="/shop" className="btn-primary text-lg px-8 shadow-lg">
          <ShoppingBag size={20} /> Order Online Now
        </Link>
      </div>
    </div>
  </section>
);

// Cakes Section - Regular cakes go to Shop, Theme cakes to Custom Enquiry
export const CakesSection = () => {
  return (
    <section id="cakes" className="section-padding bg-cream relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gradient-to-tl from-[#D4A574]/10 to-transparent blur-3xl" />
      
      <div className="container-max relative z-10">
        <div className="section-title">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
            style={{ background: 'linear-gradient(135deg, #C4956A, #A67B5B)', color: 'white' }}>
            🎂 Cakes
          </span>
          <h2>Premium Cake Price List</h2>
          <p>Freshly baked with love, customized in any design, size, or flavor you desire.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {cakes.map((cake, index) => {
            const isThemeCake = cake.name === 'Theme Cakes';
            return (
              <div key={index} className="group animate-fadeInUp" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="cake-card h-full flex flex-col overflow-hidden">
                  {/* Image */}
                  {cake.image && (
                    <div className="relative h-32 overflow-hidden">
                      <img 
                        src={cake.image} 
                        alt={`${cake.name} in Bhopal`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                      {isThemeCake && (
                        <span className="absolute top-2 left-2 px-2 py-1 text-xs font-medium text-white rounded-full"
                          style={{ background: 'linear-gradient(135deg, #C4956A, #A67B5B)' }}>
                          Custom
                        </span>
                      )}
                    </div>
                  )}
                  <div className="p-4 flex-1 flex flex-col text-center">
                    <span className="text-3xl mb-2">{cake.icon}</span>
                    <h4 className="text-sm lg:text-base mb-3 font-semibold" style={{ color: 'var(--chocolate)', fontFamily: 'Cormorant Garamond, serif' }}>{cake.name}</h4>
                    <div className="space-y-1 mb-4 flex-1">
                      <p className="text-xs lg:text-sm" style={{ color: 'var(--text-muted)' }}>
                        Half kg: <span className="price font-bold">₹{cake.halfKg}</span>
                      </p>
                      <p className="text-xs lg:text-sm" style={{ color: 'var(--text-muted)' }}>
                        1 kg: <span className="price font-bold">₹{cake.oneKg}</span>
                      </p>
                    </div>
                    <Link 
                      to={isThemeCake ? "/custom-cake" : "/shop?category=Cakes"}
                      className="text-xs py-2 px-3 rounded-full font-medium transition-all hover:shadow-md flex items-center justify-center gap-1"
                      style={{ background: 'var(--caramel)', color: 'white' }}
                    >
                      {isThemeCake ? (
                        <><Cake size={14} /> Get Quote</>
                      ) : (
                        <><ShoppingBag size={14} /> Order Now</>
                      )}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-10 p-6 rounded-3xl text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--cream-dark), var(--beige))' }}>
          <Sparkles size={24} className="mx-auto mb-3" style={{ color: 'var(--caramel)' }} />
          <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>
            All cakes can be customized – themes, designs, any size (half kg to multi-tier), flavor variations.
          </p>
          <Link to="/custom-cake" className="inline-flex items-center gap-2 mt-4 text-sm font-medium hover:underline" style={{ color: 'var(--caramel-dark)' }}>
            Request Custom Design <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

// Cheesecakes Section - All orderable via Shop
export const CheesecakesSection = () => {
  return (
    <section id="cheesecakes" className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(180deg, var(--cream-dark) 0%, var(--cream) 100%)' }}>
      <div className="container-max relative z-10">
        <div className="section-title">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
            style={{ background: 'linear-gradient(135deg, #D4A574, #C4956A)', color: 'white' }}>
            🍰 Cheesecakes
          </span>
          <h2>Premium Cheesecakes in Bhopal</h2>
          <p>Rich, creamy, and absolutely irresistible</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {cheesecakes.map((cake, index) => (
            <div key={index} className="group animate-fadeInUp" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="cake-card h-full flex flex-col overflow-hidden">
                {/* Image */}
                {cake.image && (
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={cake.image} 
                      alt={`${cake.name} in Bhopal`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-4 flex-1 flex flex-col text-center">
                  <span className="text-3xl mb-2">{cake.icon}</span>
                  <h4 className="text-sm lg:text-base mb-3 font-semibold" style={{ color: 'var(--chocolate)', fontFamily: 'Cormorant Garamond, serif' }}>{cake.name}</h4>
                  <div className="space-y-1 mb-4 flex-1">
                    <p className="text-xs lg:text-sm" style={{ color: 'var(--text-muted)' }}>
                      Half kg: <span className="price font-bold">₹{cake.halfKg}</span>
                    </p>
                    <p className="text-xs lg:text-sm" style={{ color: 'var(--text-muted)' }}>
                      1 kg: <span className="price font-bold">₹{cake.oneKg}</span>
                    </p>
                  </div>
                  <Link 
                    to="/shop?category=Cheesecakes"
                    className="text-xs py-2 px-3 rounded-full font-medium transition-all hover:shadow-md flex items-center justify-center gap-1"
                    style={{ background: 'var(--caramel)', color: 'white' }}
                  >
                    <ShoppingBag size={14} /> Order Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Offers Section - Enhanced
const iconMapOffers = {
  Tag: Tag,
  Truck: Truck,
  Gift: Gift
};

export const OffersSection = () => (
  <section id="offers" className="section-padding bg-cream relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[var(--cream-dark)] to-transparent opacity-50" />
    
    <div className="container-max relative z-10">
      <div className="section-title">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4 animate-pulse-slow" 
          style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', color: 'white' }}>
          🎉 Offers
        </span>
        <h2>Special Offers</h2>
        <p>Grab these amazing deals while they last!</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer, index) => {
          const IconComponent = iconMapOffers[offer.icon];
          return (
            <div key={offer.id} className="offer-card animate-fadeInUp group cursor-pointer" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
                {IconComponent && <IconComponent size={32} />}
              </div>
              <h4 className="text-xl lg:text-2xl mb-2 font-bold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{offer.title}</h4>
              <p className="text-white/90">{offer.description}</p>
            </div>
          );
        })}
      </div>
      
      <p className="text-center mt-8 text-sm" style={{ color: 'var(--text-muted)' }}>
        *Offers applied automatically at checkout.
      </p>
    </div>
  </section>
);

// Custom Orders Section - Links to Custom Cake Enquiry Page
export const CustomOrdersSection = () => {
  return (
    <section className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--chocolate) 0%, var(--chocolate-light) 100%)' }}>
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gradient-to-bl from-[#D4A574]/20 to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gradient-to-tr from-[#E8B4A4]/10 to-transparent blur-2xl" />

      <div className="container-max relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6" 
                style={{ background: 'rgba(212, 165, 116, 0.3)', color: 'var(--gold-light)' }}>
                ✨ Custom Orders
              </span>
              <h2 className="text-white mb-4">Custom Theme Cakes in Bhopal</h2>
              <p className="text-lg mb-8" style={{ color: 'var(--gold-light)' }}>
                We make customized cakes for birthdays, anniversaries, baby showers & special events.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-10">
                {['Custom designs & themes', 'Any size available', 'Premium finishing', 'Pre-order recommended'].map((item, i) => (
                  <div key={i} className="p-4 rounded-2xl flex items-center gap-3" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <Check size={20} style={{ color: '#25D366' }} />
                    <p className="text-sm text-white/90">{item}</p>
                  </div>
                ))}
              </div>
              
              <Link to="/custom-cake" className="btn-primary text-lg px-8 shadow-lg shadow-[#C4956A]/30 inline-flex items-center gap-2">
                <Cake size={20} /> Get Custom Cake Quote
              </Link>
            </div>

            {/* Image */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1693059740560-21151639561f?w=600&q=80"
                    alt="Custom theme cake in Bhopal"
                    className="w-full h-80 object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1,2,3,4,5].map((i) => (
                        <Star key={i} size={16} fill="#D4A574" color="#D4A574" />
                      ))}
                    </div>
                    <span className="text-sm font-medium" style={{ color: 'var(--chocolate)' }}>100+ Custom Cakes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Order Section - How to Order (Website focused)
export const OrderSection = () => {
  return (
    <section id="order" className="section-padding relative overflow-hidden" style={{ background: 'var(--cream-dark)' }}>
      <div className="container-max relative z-10">
        <div className="section-title">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
            style={{ background: 'linear-gradient(135deg, #C4956A, #D4A574)', color: 'white' }}>
            <ShoppingBag size={16} /> Easy Ordering
          </span>
          <h2>Order Cakes & Desserts Online in Bhopal</h2>
          <p>Simple 3-step ordering process</p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-6 top-12 bottom-12 w-0.5 hidden md:block" style={{ background: 'linear-gradient(180deg, var(--caramel), var(--gold))' }} />
            
            <div className="space-y-8">
              {[
                { step: 1, title: 'Browse & Select', desc: 'Explore our menu and add your favorite desserts to cart' },
                { step: 2, title: 'Choose Delivery Date', desc: 'Select your preferred delivery date and time slot' },
                { step: 3, title: 'Pay Securely Online', desc: 'Complete payment via UPI, Card, or Net Banking' }
              ].map((item, index) => (
                <div key={item.step} className="order-step animate-fadeInUp bg-white rounded-2xl p-6 shadow-sm" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="step-number shadow-lg">{item.step}</div>
                  <div className="flex-1">
                    <h4 className="text-lg mb-1 font-semibold" style={{ color: 'var(--chocolate)', fontFamily: 'Cormorant Garamond, serif' }}>{item.title}</h4>
                    <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-6 rounded-3xl mt-10 max-w-2xl mx-auto" style={{ background: 'var(--cream)' }}>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <li className="flex items-center gap-2"><Truck size={16} style={{ color: 'var(--caramel)' }} />Free delivery above ₹1000</li>
            <li className="flex items-center gap-2"><Gift size={16} style={{ color: 'var(--caramel)' }} />Bulk / party orders available</li>
          </ul>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link to="/shop" className="btn-primary text-lg px-8 shadow-lg shadow-[#C4956A]/30">
            <ShoppingBag size={20} /> Shop Now
          </Link>
          <Link to="/custom-cake" className="btn-secondary text-lg px-8 border-2 rounded-full flex items-center justify-center gap-2 font-medium transition-all hover:bg-[#C4956A]/10" style={{ borderColor: 'var(--caramel)', color: 'var(--chocolate)' }}>
            <Cake size={20} /> Custom Cake
          </Link>
        </div>
      </div>
    </section>
  );
};

// Instagram Section with Real Images
export const InstagramSection = () => {
  const handleInstagramClick = () => {
    window.open(brandInfo.instagramLink, '_blank');
  };

  return (
    <section className="section-padding bg-cream relative overflow-hidden">
      <div className="container-max relative z-10">
        <div className="section-title">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4 text-white"
            style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}>
            <Instagram size={16} /> Instagram
          </span>
          <h2>Follow Us on Instagram</h2>
          <p>See our latest creations and behind the scenes</p>
        </div>
        
        <div className="instagram-grid mb-8">
          {instagramPosts.map((post) => (
            <button 
              key={post.id}
              onClick={handleInstagramClick}
              className="instagram-post group"
            >
              <img 
                src={post.image} 
                alt={post.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram size={32} className="text-white" />
              </div>
            </button>
          ))}
        </div>
        
        <div className="text-center">
          <button 
            onClick={handleInstagramClick}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium shadow-lg transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
          >
            <Instagram size={20} /> Follow {brandInfo.instagram}
          </button>
        </div>
      </div>
    </section>
  );
};

// Testimonials Section - Enhanced
export const TestimonialsSection = () => (
  <section className="section-padding relative overflow-hidden" style={{ background: 'var(--cream-dark)' }}>
    <div className="container-max relative z-10">
      <div className="section-title">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
          style={{ background: 'linear-gradient(135deg, #D4A574, #C4956A)', color: 'white' }}>
          <Star size={16} fill="white" /> Reviews
        </span>
        <h2>What Our Customers Say</h2>
        <p>Loved by dessert enthusiasts across Bhopal</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((review, index) => (
          <div key={review.id} className="testimonial-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
            <Quote size={32} className="mb-4 opacity-20" style={{ color: 'var(--caramel)' }} />
            <div className="flex gap-1 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={16} fill="#D4A574" color="#D4A574" />
              ))}
            </div>
            <p className="mb-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>&ldquo;{review.text}&rdquo;</p>
            <p className="font-semibold" style={{ color: 'var(--chocolate)' }}>— {review.author}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// FAQ Section - Updated answers
export const FAQSection = () => (
  <section className="section-padding bg-cream relative overflow-hidden">
    <div className="container-max relative z-10">
      <div className="section-title">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
          style={{ background: 'var(--beige)', color: 'var(--chocolate)' }}>
          ❓ FAQs
        </span>
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions</p>
      </div>
      
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-0" className="bg-white rounded-2xl px-6 border-none shadow-sm overflow-hidden">
            <AccordionTrigger className="text-left hover:no-underline py-5" style={{ color: 'var(--chocolate)' }}>
              <span className="font-medium pr-4">How do I place an order?</span>
            </AccordionTrigger>
            <AccordionContent className="pb-5" style={{ color: 'var(--text-secondary)' }}>
              Simply browse our shop, add items to your cart, choose your delivery date, and pay securely online. For custom theme cakes, fill out our custom enquiry form.
            </AccordionContent>
          </AccordionItem>
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index + 1}`}
              className="bg-white rounded-2xl px-6 border-none shadow-sm overflow-hidden"
            >
              <AccordionTrigger className="text-left hover:no-underline py-5" style={{ color: 'var(--chocolate)' }}>
                <span className="font-medium pr-4">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-5" style={{ color: 'var(--text-secondary)' }}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

// Contact Section - WhatsApp for enquiries only
export const ContactSection = () => {
  const [formData, setFormData] = React.useState({ name: '', phone: '', occasion: '', message: '' });
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open WhatsApp with enquiry (not order)
    const message = `Hi! I have an enquiry.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nOccasion: ${formData.occasion}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent(message)}`, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', occasion: '', message: '' });
    }, 3000);
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent('Hi! I have a question about The Sugar Story.')}`, '_blank');
  };

  const handleInstagramClick = () => {
    window.open(brandInfo.instagramLink, '_blank');
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden" style={{ background: 'var(--cream-dark)' }}>
      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6" 
              style={{ background: 'var(--beige)', color: 'var(--chocolate)' }}>
              📞 Contact
            </span>
            <h2 className="mb-4" style={{ color: 'var(--chocolate)' }}>Get in Touch</h2>
            <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
              Have a question or need help? Reach out to us for enquiries and support.
            </p>
            
            <div className="space-y-4">
              <button 
                onClick={handleWhatsAppClick}
                className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm w-full text-left transition-all hover:shadow-md hover:scale-[1.02] group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/30">
                  <MessageCircle size={26} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold" style={{ color: 'var(--chocolate)' }}>WhatsApp (Enquiries)</p>
                  <p style={{ color: 'var(--text-muted)' }}>{brandInfo.whatsapp}</p>
                </div>
                <ChevronRight size={20} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={handleInstagramClick}
                className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm w-full text-left transition-all hover:shadow-md hover:scale-[1.02] group"
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}>
                  <Instagram size={26} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold" style={{ color: 'var(--chocolate)' }}>Instagram</p>
                  <p style={{ color: 'var(--text-muted)' }}>{brandInfo.instagram}</p>
                </div>
                <ChevronRight size={20} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, var(--caramel), var(--gold))' }}>
                  <MapPin size={26} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold" style={{ color: 'var(--chocolate)' }}>Location</p>
                  <p style={{ color: 'var(--text-muted)' }}>{brandInfo.city}, India</p>
                </div>
              </div>
            </div>
            
            {/* Order CTA */}
            <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-[#C4956A]/20 to-[#D4A574]/20">
              <p className="text-sm mb-3" style={{ color: 'var(--chocolate)' }}>
                <strong>Ready to order?</strong> Place your order directly on our website.
              </p>
              <Link to="/shop" className="btn-primary text-sm">
                <ShoppingBag size={16} /> Shop Now
              </Link>
            </div>
          </div>
          
          <div className="contact-form">
            <h3 className="mb-6" style={{ color: 'var(--chocolate)', fontFamily: 'Cormorant Garamond, serif' }}>Send an Enquiry</h3>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                  <Check size={40} className="text-white" />
                </div>
                <h4 className="text-xl mb-2" style={{ color: 'var(--chocolate)' }}>Thanks!</h4>
                <p style={{ color: 'var(--text-muted)' }}>We&apos;ll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your name"
                    className="transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Phone *</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Enquiry Type</label>
                  <select 
                    value={formData.occasion}
                    onChange={(e) => setFormData({...formData, occasion: e.target.value})}
                  >
                    <option value="">Select type</option>
                    <option value="General Question">General Question</option>
                    <option value="Bulk Order Enquiry">Bulk Order Enquiry</option>
                    <option value="Delivery Question">Delivery Question</option>
                    <option value="Custom Cake">Custom Cake</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Message</label>
                  <textarea 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us your question..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center shadow-lg shadow-[#C4956A]/30">
                  <Send size={18} /> Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer - Enhanced
export const Footer = () => {
  const handleInstagramClick = () => {
    window.open(brandInfo.instagramLink, '_blank');
  };

  return (
    <footer className="footer py-16 px-4 lg:px-8 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-bl from-[#D4A574]/10 to-transparent blur-3xl" />

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4A574] to-[#C4956A] flex items-center justify-center">
                <Sparkles size={24} className="text-white" />
              </div>
              <h4 className="text-2xl font-semibold" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--gold-light)' }}>
                The Sugar Story
              </h4>
            </div>
            <p className="mb-4 max-w-md" style={{ color: 'var(--gold-light)', opacity: 0.8 }}>
              Premium homemade bakery in Bhopal offering jar cakes, brownies, cheesecakes, cookies, donuts and custom theme cakes. Crafted with expertise by an Ex Taj Chef.
            </p>
            <p className="text-sm" style={{ color: 'var(--gold-light)', opacity: 0.6 }}>
              Homemade • Premium • Freshly Baked
            </p>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4" style={{ color: 'var(--gold-light)' }}>Quick Links</h5>
            <ul className="space-y-3">
              <li>
                <Link to="/shop" className="text-sm hover:underline flex items-center gap-2 group" style={{ color: 'var(--cream)' }}>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  Shop Online
                </Link>
              </li>
              {['Menu', 'Cakes', 'Cheesecakes', 'Offers'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm hover:underline flex items-center gap-2 group" style={{ color: 'var(--cream)' }}>
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/custom-cake" className="text-sm hover:underline flex items-center gap-2 group" style={{ color: 'var(--cream)' }}>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  Custom Cakes
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4" style={{ color: 'var(--gold-light)' }}>Contact Us</h5>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm" style={{ color: 'var(--cream)' }}>
                <Phone size={16} /> {brandInfo.whatsapp}
              </li>
              <li>
                <button onClick={handleInstagramClick} className="flex items-center gap-3 text-sm hover:underline" style={{ color: 'var(--cream)' }}>
                  <Instagram size={16} /> {brandInfo.instagram}
                </button>
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: 'var(--cream)' }}>
                <MapPin size={16} /> {brandInfo.city}, India
              </li>
            </ul>
            
            <div className="flex gap-3 mt-6">
              <Link 
                to="/shop"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ background: 'var(--caramel)' }}
              >
                <ShoppingBag size={18} className="text-white" />
              </Link>
              <button 
                onClick={handleInstagramClick}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
              >
                <Instagram size={18} className="text-white" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t text-center" style={{ borderColor: 'rgba(232, 201, 168, 0.2)' }}>
          <p className="text-sm" style={{ color: 'var(--gold-light)', opacity: 0.6 }}>
            © {new Date().getFullYear()} The Sugar Story. All rights reserved. | Made with ❤️ in Bhopal
          </p>
        </div>
      </div>
    </footer>
  );
};

// Floating Buttons - WhatsApp for enquiries, Shop for orders
export const FloatingButtons = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent('Hi! I have a question about The Sugar Story.')}`, '_blank');
  };

  return (
    <>
      <button 
        onClick={handleWhatsAppClick}
        className="floating-whatsapp"
        aria-label="WhatsApp Enquiry"
        title="Enquiries Only"
      >
        <MessageCircle size={28} />
      </button>
      <Link 
        to="/shop"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full text-white font-medium shadow-lg hover:scale-105 transition-transform"
        style={{ background: 'linear-gradient(135deg, var(--caramel), var(--caramel-dark))' }}
        aria-label="Shop Now"
      >
        <ShoppingBag size={20} /> Order
      </Link>
    </>
  );
};
