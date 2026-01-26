import React from 'react';
import { MessageCircle, Instagram, Menu as MenuIcon, Utensils, Tag, Truck, Gift, Star, Heart, ChefHat, Cake, MapPin, Phone, Clock, ArrowRight, Check, Send, ExternalLink, Plus, Minus, X } from 'lucide-react';
import { brandInfo, menuCategories, cakes, cheesecakes, offers, testimonials, faqs, instagramPosts } from '../data/mock';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

// Full Menu Section
export const MenuSection = () => (
  <section id="menu" className="section-padding bg-cream-dark">
    <div className="container-max">
      <div className="section-title">
        <h2>Complete Dessert Menu with Prices</h2>
        <p>Prices are in INR. Pre-order recommended.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {Object.entries(menuCategories).map(([key, category], index) => (
          <div key={key} className="menu-category animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{category.emoji}</span>
              <h3 className="text-xl" style={{ color: 'var(--chocolate)' }}>{category.title}</h3>
            </div>
            
            {category.note && (
              <p className="text-sm mb-4 p-3 rounded-lg" style={{ background: 'var(--cream)', color: 'var(--text-muted)' }}>
                {category.note}
              </p>
            )}
            
            <div className="space-y-1">
              {category.items.map((item, i) => (
                <div key={i} className="menu-item">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{item.icon}</span>
                    <span style={{ color: 'var(--text-primary)' }}>
                      {item.name}
                      {item.weight && <span className="text-xs ml-1" style={{ color: 'var(--text-muted)' }}>({item.weight})</span>}
                    </span>
                  </div>
                  <span className="price">₹{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Cakes Section
export const CakesSection = () => (
  <section id="cakes" className="section-padding bg-cream">
    <div className="container-max">
      <div className="section-title">
        <h2>Premium Cake Price List</h2>
        <p>Freshly baked with love, customized in any design, size, or flavor you desire.</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {cakes.map((cake, index) => (
          <div key={index} className="cake-card animate-fadeInUp" style={{ animationDelay: `${index * 0.05}s` }}>
            <span className="text-4xl mb-3 block">{cake.icon}</span>
            <h4 className="text-base lg:text-lg mb-3" style={{ color: 'var(--chocolate)' }}>{cake.name}</h4>
            <div className="space-y-1">
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Half kg: <span className="price">₹{cake.halfKg}</span>
              </p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                1 kg: <span className="price">₹{cake.oneKg}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-10 p-6 rounded-2xl text-center" style={{ background: 'var(--cream-dark)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>
          <span style={{ color: 'var(--caramel)' }}>✨</span> All cakes can be customized – themes, designs, any size (half kg to multi-tier), flavor variations.
        </p>
      </div>
    </div>
  </section>
);

// Cheesecakes Section
export const CheesecakesSection = () => (
  <section id="cheesecakes" className="section-padding" style={{ background: 'var(--cream-dark)' }}>
    <div className="container-max">
      <div className="section-title">
        <h2>Premium Cheesecakes in Bhopal</h2>
        <p>Rich, creamy, and absolutely irresistible</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
        {cheesecakes.map((cake, index) => (
          <div key={index} className="cake-card animate-fadeInUp" style={{ animationDelay: `${index * 0.05}s` }}>
            <span className="text-4xl mb-3 block">{cake.icon}</span>
            <h4 className="text-base lg:text-lg mb-3" style={{ color: 'var(--chocolate)' }}>{cake.name}</h4>
            <div className="space-y-1">
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Half kg: <span className="price">₹{cake.halfKg}</span>
              </p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                1 kg: <span className="price">₹{cake.oneKg}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Offers Section
const iconMapOffers = {
  Tag: Tag,
  Truck: Truck,
  Gift: Gift
};

export const OffersSection = () => (
  <section id="offers" className="section-padding bg-cream">
    <div className="container-max">
      <div className="section-title">
        <h2>Special Offers</h2>
        <p>Grab these amazing deals while they last!</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer, index) => {
          const IconComponent = iconMapOffers[offer.icon];
          return (
            <div key={offer.id} className="offer-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
              {IconComponent && <IconComponent size={40} className="mx-auto mb-4" />}
              <h4 className="text-xl lg:text-2xl mb-2 font-bold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{offer.title}</h4>
              <p className="text-white/90">{offer.description}</p>
            </div>
          );
        })}
      </div>
      
      <p className="text-center mt-8 text-sm" style={{ color: 'var(--text-muted)' }}>
        *Offers may change weekly. Confirm on WhatsApp.
      </p>
    </div>
  </section>
);

// Custom Orders Section
export const CustomOrdersSection = () => (
  <section className="section-padding" style={{ background: 'linear-gradient(135deg, var(--chocolate) 0%, var(--chocolate-light) 100%)' }}>
    <div className="container-max">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-white mb-4">Custom Theme Cakes in Bhopal</h2>
        <p className="text-lg mb-8" style={{ color: 'var(--gold-light)' }}>
          We make customized cakes for birthdays, anniversaries, baby showers & special events.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {['Custom designs & themes', 'Any size available', 'Premium finishing', 'Pre-order recommended'].map((item, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.1)' }}>
              <Check size={24} className="mx-auto mb-2" style={{ color: 'var(--gold)' }} />
              <p className="text-sm text-white/90">{item}</p>
            </div>
          ))}
        </div>
        
        <a href={brandInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-lg px-8">
          <MessageCircle size={20} /> Get Custom Cake Quote
        </a>
      </div>
    </div>
  </section>
);

// Order Section
export const OrderSection = () => (
  <section id="order" className="section-padding bg-cream-dark">
    <div className="container-max">
      <div className="section-title">
        <h2>Order Cakes & Desserts Online in Bhopal</h2>
        <p>Simple 3-step ordering process</p>
      </div>
      
      <div className="max-w-2xl mx-auto space-y-6 mb-12">
        {[
          { step: 1, title: 'Choose items from menu', desc: 'Browse our delicious selection' },
          { step: 2, title: 'Share delivery date & quantity', desc: 'Tell us when you need it' },
          { step: 3, title: 'Confirm order on WhatsApp', desc: 'Quick confirmation & updates' }
        ].map((item) => (
          <div key={item.step} className="order-step animate-fadeInUp">
            <div className="step-number">{item.step}</div>
            <div>
              <h4 className="text-lg mb-1" style={{ color: 'var(--chocolate)' }}>{item.title}</h4>
              <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-6 rounded-2xl mb-8" style={{ background: 'var(--cream)' }}>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <li className="flex items-center gap-2"><Clock size={16} style={{ color: 'var(--caramel)' }} />Same day availability depends on slots</li>
          <li className="flex items-center gap-2"><Gift size={16} style={{ color: 'var(--caramel)' }} />Bulk / party orders available</li>
        </ul>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href={brandInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-lg px-8">
          <MessageCircle size={20} /> Order on WhatsApp
        </a>
        <a href={brandInfo.instagramLink} target="_blank" rel="noopener noreferrer" className="btn-secondary text-lg px-8" style={{ borderColor: '#E1306C', color: '#E1306C' }}>
          <Instagram size={20} /> DM on Instagram
        </a>
      </div>
    </div>
  </section>
);

// Instagram Section
export const InstagramSection = () => (
  <section className="section-padding bg-cream">
    <div className="container-max">
      <div className="section-title">
        <h2>Follow Us on Instagram</h2>
        <p>See our latest creations and behind the scenes</p>
      </div>
      
      <div className="instagram-grid mb-8">
        {instagramPosts.map((post) => (
          <a 
            key={post.id} 
            href={brandInfo.instagramLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="instagram-post flex items-center justify-center"
          >
            <Instagram size={32} style={{ color: 'var(--caramel)', opacity: 0.5 }} />
          </a>
        ))}
      </div>
      
      <div className="text-center">
        <a 
          href={brandInfo.instagramLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn-secondary px-8"
          style={{ borderColor: '#E1306C', color: '#E1306C' }}
        >
          <Instagram size={20} /> View Instagram {brandInfo.instagram}
        </a>
      </div>
    </div>
  </section>
);

// Testimonials Section
export const TestimonialsSection = () => (
  <section className="section-padding" style={{ background: 'var(--cream-dark)' }}>
    <div className="container-max">
      <div className="section-title">
        <h2>What Our Customers Say</h2>
        <p>Loved by dessert enthusiasts across Bhopal</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((review, index) => (
          <div key={review.id} className="testimonial-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex gap-1 mb-4 pt-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="#D4A574" color="#D4A574" />
              ))}
            </div>
            <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>{review.text}</p>
            <p className="font-medium" style={{ color: 'var(--chocolate)' }}>— {review.author}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// FAQ Section
export const FAQSection = () => (
  <section className="section-padding bg-cream">
    <div className="container-max">
      <div className="section-title">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions</p>
      </div>
      
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-white rounded-2xl px-6 border-none shadow-sm"
            >
              <AccordionTrigger className="text-left hover:no-underline py-5" style={{ color: 'var(--chocolate)' }}>
                <span className="font-medium">{faq.question}</span>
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

// Contact Section
export const ContactSection = () => {
  const [formData, setFormData] = React.useState({ name: '', phone: '', occasion: '', message: '' });
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding" style={{ background: 'var(--cream-dark)' }}>
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="mb-4" style={{ color: 'var(--chocolate)' }}>Get in Touch</h2>
            <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
              Have a question or want to place a custom order? Reach out to us!
            </p>
            
            <div className="space-y-6">
              <a href={brandInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm transition-transform hover:scale-102">
                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                  <MessageCircle size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'var(--chocolate)' }}>WhatsApp</p>
                  <p style={{ color: 'var(--text-muted)' }}>{brandInfo.whatsapp}</p>
                </div>
              </a>
              
              <a href={brandInfo.instagramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm transition-transform hover:scale-102">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}>
                  <Instagram size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'var(--chocolate)' }}>Instagram</p>
                  <p style={{ color: 'var(--text-muted)' }}>{brandInfo.instagram}</p>
                </div>
              </a>
              
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--caramel)' }}>
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'var(--chocolate)' }}>Location</p>
                  <p style={{ color: 'var(--text-muted)' }}>{brandInfo.city}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <h3 className="mb-6" style={{ color: 'var(--chocolate)' }}>Send an Inquiry</h3>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'var(--sage)' }}>
                  <Check size={32} className="text-white" />
                </div>
                <h4 style={{ color: 'var(--chocolate)' }}>Thanks!</h4>
                <p style={{ color: 'var(--text-muted)' }}>We'll contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Phone</label>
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
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="valentine">Valentine's Day</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="other">Other</option>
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
                <button type="submit" className="btn-primary w-full justify-center">
                  <Send size={18} /> Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
export const Footer = () => (
  <footer className="footer py-12 px-4 lg:px-8">
    <div className="container-max">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h4 className="text-xl mb-4 font-semibold" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--gold-light)' }}>
            The Sugar Story
          </h4>
          <p className="mb-4" style={{ color: 'var(--gold-light)', opacity: 0.8 }}>
            Premium Homemade Desserts in Bhopal
          </p>
          <p className="text-sm" style={{ color: 'var(--gold-light)', opacity: 0.6 }}>
            Homemade • Premium • Freshly Baked
          </p>
        </div>
        
        <div>
          <h5 className="font-semibold mb-4" style={{ color: 'var(--gold-light)' }}>Quick Links</h5>
          <ul className="space-y-2">
            {['Menu', 'Cakes', 'Cheesecakes', 'Valentine Hampers', 'Offers'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm hover:underline" style={{ color: 'var(--cream)' }}>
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
              <a href={brandInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm" style={{ color: 'var(--cream)' }}>
                <MessageCircle size={16} /> {brandInfo.whatsapp}
              </a>
            </li>
            <li>
              <a href={brandInfo.instagramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm" style={{ color: 'var(--cream)' }}>
                <Instagram size={16} /> {brandInfo.instagram}
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm" style={{ color: 'var(--cream)' }}>
              <MapPin size={16} /> {brandInfo.city}
            </li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t text-center" style={{ borderColor: 'rgba(232, 201, 168, 0.2)' }}>
        <p className="text-sm" style={{ color: 'var(--gold-light)', opacity: 0.6 }}>
          © {new Date().getFullYear()} The Sugar Story. All rights reserved.
        </p>
        <p className="text-xs mt-2" style={{ color: 'var(--gold-light)', opacity: 0.4 }}>
          The Sugar Story is a premium homemade bakery in Bhopal offering jar cakes, brownies, cheesecakes, cookies, donuts and custom theme cakes.
        </p>
      </div>
    </div>
  </footer>
);

// Floating Buttons
export const FloatingButtons = () => (
  <>
    <a 
      href={brandInfo.whatsappLink} 
      target="_blank" 
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
    <a 
      href={brandInfo.instagramLink} 
      target="_blank" 
      rel="noopener noreferrer"
      className="floating-instagram"
      aria-label="Follow on Instagram"
    >
      <Instagram size={28} />
    </a>
  </>
);
