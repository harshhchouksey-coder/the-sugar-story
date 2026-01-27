import React from 'react';
import { MessageCircle, Instagram, Tag, Truck, Gift, Star, Clock, Check, MapPin, Send, Quote, ChevronRight, Sparkles, Heart, Phone } from 'lucide-react';
import { brandInfo, menuCategories, cakes, cheesecakes, offers, testimonials, faqs, instagramPosts } from '../data/mock';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

// Full Menu Section with Category Images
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
        <p>Prices are in INR. Pre-order recommended for best experience.</p>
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
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Cakes Section with Premium Cards and Images
export const CakesSection = () => {
  const handleWhatsAppOrder = (cakeName) => {
    const message = `Hi! I would like to order ${cakeName} from The Sugar Story.`;
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent(message)}`, '_blank');
  };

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
          {cakes.map((cake, index) => (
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
                  <button 
                    onClick={() => handleWhatsAppOrder(cake.name)}
                    className="text-xs py-2 px-3 rounded-full font-medium transition-all opacity-0 group-hover:opacity-100"
                    style={{ background: 'var(--caramel)', color: 'white' }}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-10 p-6 rounded-3xl text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--cream-dark), var(--beige))' }}>
          <Sparkles size={24} className="mx-auto mb-3" style={{ color: 'var(--caramel)' }} />
          <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>
            All cakes can be customized – themes, designs, any size (half kg to multi-tier), flavor variations.
          </p>
        </div>
      </div>
    </section>
  );
};

// Cheesecakes Section with Images
export const CheesecakesSection = () => {
  const handleWhatsAppOrder = (cakeName) => {
    const message = `Hi! I would like to order ${cakeName} from The Sugar Story.`;
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent(message)}`, '_blank');
  };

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
                  <button 
                    onClick={() => handleWhatsAppOrder(cake.name)}
                    className="text-xs py-2 px-3 rounded-full font-medium transition-all"
                    style={{ background: 'var(--caramel)', color: 'white' }}
                  >
                    Order Now
                  </button>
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
        *Offers may change weekly. Confirm on WhatsApp before ordering.
      </p>
    </div>
  </section>
);

// Custom Orders Section - Enhanced
export const CustomOrdersSection = () => {
  const handleCustomOrderClick = () => {
    const message = "Hi! I would like to inquire about a custom cake order from The Sugar Story.";
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent(message)}`, '_blank');
  };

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
              
              <button onClick={handleCustomOrderClick} className="btn-whatsapp text-lg px-8 shadow-lg shadow-green-500/30">
                <MessageCircle size={20} /> Get Custom Cake Quote
              </button>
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

// Order Section - Enhanced
export const OrderSection = () => {
  const handleWhatsAppClick = () => {
    window.open(brandInfo.whatsappLink, '_blank');
  };

  const handleInstagramClick = () => {
    window.open(brandInfo.instagramLink, '_blank');
  };

  return (
    <section id="order" className="section-padding relative overflow-hidden" style={{ background: 'var(--cream-dark)' }}>
      <div className="container-max relative z-10">
        <div className="section-title">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
            style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', color: 'white' }}>
            <MessageCircle size={16} /> Easy Ordering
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
                { step: 1, title: 'Choose items from menu', desc: 'Browse our delicious selection of jar cakes, brownies, cheesecakes & more' },
                { step: 2, title: 'Share delivery date & quantity', desc: 'Tell us when you need it and how many servings' },
                { step: 3, title: 'Confirm order on WhatsApp', desc: 'Quick confirmation, payment & delivery updates' }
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
            <li className="flex items-center gap-2"><Clock size={16} style={{ color: 'var(--caramel)' }} />Same day availability depends on slots</li>
            <li className="flex items-center gap-2"><Gift size={16} style={{ color: 'var(--caramel)' }} />Bulk / party orders available</li>
          </ul>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <button onClick={handleWhatsAppClick} className="btn-whatsapp text-lg px-8 shadow-lg shadow-green-500/30">
            <MessageCircle size={20} /> Order on WhatsApp
          </button>
          <button 
            onClick={handleInstagramClick} 
            className="flex items-center justify-center gap-2 px-8 py-3 rounded-full text-lg font-medium text-white shadow-lg transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
          >
            <Instagram size={20} /> DM on Instagram
          </button>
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

// FAQ Section - Enhanced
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
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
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

// Contact Section - Enhanced
export const ContactSection = () => {
  const [formData, setFormData] = React.useState({ name: '', phone: '', occasion: '', message: '' });
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open WhatsApp with form data
    const message = `Hi! I'm ${formData.name}.\nPhone: ${formData.phone}\nOccasion: ${formData.occasion}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/917906759188?text=${encodeURIComponent(message)}`, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', occasion: '', message: '' });
    }, 3000);
  };

  const handleWhatsAppClick = () => {
    window.open(brandInfo.whatsappLink, '_blank');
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
              Have a question or want to place a custom order? Reach out to us!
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
                  <p className="font-semibold" style={{ color: 'var(--chocolate)' }}>WhatsApp</p>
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
          </div>
          
          <div className="contact-form">
            <h3 className="mb-6" style={{ color: 'var(--chocolate)', fontFamily: 'Cormorant Garamond, serif' }}>Send an Inquiry</h3>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                  <Check size={40} className="text-white" />
                </div>
                <h4 className="text-xl mb-2" style={{ color: 'var(--chocolate)' }}>Thanks!</h4>
                <p style={{ color: 'var(--text-muted)' }}>We&apos;ll contact you shortly on WhatsApp.</p>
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
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Occasion</label>
                  <select 
                    value={formData.occasion}
                    onChange={(e) => setFormData({...formData, occasion: e.target.value})}
                  >
                    <option value="">Select occasion</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Valentine Day">Valentine&apos;s Day</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Message</label>
                  <textarea 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us about your requirements..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center shadow-lg shadow-[#C4956A]/30">
                  <Send size={18} /> Send via WhatsApp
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
  const handleWhatsAppClick = () => {
    window.open(brandInfo.whatsappLink, '_blank');
  };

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
              {['Menu', 'Cakes', 'Cheesecakes', 'Valentine Hampers', 'Offers'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm hover:underline flex items-center gap-2 group" style={{ color: 'var(--cream)' }}>
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4" style={{ color: 'var(--gold-light)' }}>Contact Us</h5>
            <ul className="space-y-3">
              <li>
                <button onClick={handleWhatsAppClick} className="flex items-center gap-3 text-sm hover:underline" style={{ color: 'var(--cream)' }}>
                  <Phone size={16} /> {brandInfo.whatsapp}
                </button>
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
              <button 
                onClick={handleWhatsAppClick}
                className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-600 transition-colors"
              >
                <MessageCircle size={18} className="text-white" />
              </button>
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

// Floating Buttons - Enhanced
export const FloatingButtons = () => {
  const handleWhatsAppClick = () => {
    window.open(brandInfo.whatsappLink, '_blank');
  };

  const handleInstagramClick = () => {
    window.open(brandInfo.instagramLink, '_blank');
  };

  return (
    <>
      <button 
        onClick={handleWhatsAppClick}
        className="floating-whatsapp animate-pulse-slow"
        aria-label="Order on WhatsApp"
      >
        <MessageCircle size={28} />
      </button>
      <button 
        onClick={handleInstagramClick}
        className="floating-instagram"
        aria-label="Follow on Instagram"
      >
        <Instagram size={28} />
      </button>
    </>
  );
};
