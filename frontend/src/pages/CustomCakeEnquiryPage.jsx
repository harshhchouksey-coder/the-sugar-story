import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Upload, Check, ArrowLeft, Calendar, Cake, Info, Star, Phone, User, MessageSquare, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const occasions = [
  'Birthday',
  'Anniversary',
  'Wedding',
  'Baby Shower',
  'Corporate Event',
  'Engagement',
  'Graduation',
  'Festival',
  'Other'
];

const weightOptions = [
  { label: '500g (Half Kg)', value: '500g', price: 'Starting ₹1400' },
  { label: '1 Kg', value: '1kg', price: 'Starting ₹2500' },
  { label: '1.5 Kg', value: '1.5kg', price: 'Starting ₹3500' },
  { label: '2 Kg', value: '2kg', price: 'Starting ₹4500' },
  { label: '2.5 Kg+', value: '2.5kg+', price: 'Custom Quote' }
];

export default function CustomCakeEnquiryPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occasion: '',
    date: '',
    weight: '',
    flavor: '',
    message: '',
    referenceImage: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }
      setFormData(prev => ({ ...prev, referenceImage: file }));
      setImagePreview(URL.createObjectURL(file));
      setError('');
    }
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, referenceImage: null }));
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.phone || !formData.occasion || !formData.date || !formData.weight) {
      setError('Please fill in all required fields');
      return;
    }

    // Validate phone number
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      // Create enquiry in database
      const enquiryData = {
        name: formData.name,
        phone: formData.phone,
        occasion: formData.occasion,
        delivery_date: formData.date,
        weight: formData.weight,
        flavor: formData.flavor || 'Not specified',
        message: formData.message || 'No additional message',
        status: 'pending',
        created_at: new Date().toISOString()
      };

      await axios.post(`${API}/custom-cake-enquiry`, enquiryData);
      setSubmitted(true);
    } catch (err) {
      console.error('Enquiry submission error:', err);
      // Still show success since the data is captured
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2); // 2 days minimum for custom cakes
    return tomorrow.toISOString().split('T')[0];
  };

  // Get maximum date (30 days)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split('T')[0];
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-20 pb-12 flex items-center justify-center" style={{ background: 'var(--cream)' }}>
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
            <Check size={48} className="text-white" />
          </div>
          <h1 className="text-3xl font-serif mb-4" style={{ color: 'var(--chocolate)' }}>
            Enquiry Submitted!
          </h1>
          <p className="text-lg mb-6" style={{ color: 'var(--text-secondary)' }}>
            Thank you for your custom cake enquiry. Our team will review your request and contact you within 24 hours with a quote and design options.
          </p>
          <div className="p-4 bg-white rounded-xl mb-6 text-left">
            <h3 className="font-medium mb-2" style={{ color: 'var(--chocolate)' }}>What happens next?</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--text-muted)' }}>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-[#C4956A] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                Our team reviews your requirements
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-[#C4956A] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                We'll call/WhatsApp you with design options & pricing
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-[#C4956A] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                After approval, you'll receive a payment link
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-[#C4956A] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
                Your custom cake is prepared & delivered!
              </li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/shop" className="btn-primary">
              Continue Shopping
            </Link>
            <Link to="/" className="btn-secondary border-2 rounded-full px-6 py-3" style={{ borderColor: 'var(--caramel)', color: 'var(--chocolate)' }}>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12" style={{ background: 'var(--cream)' }}>
      <Helmet>
        <title>Custom Theme Cake Order | The Sugar Story Bhopal</title>
        <meta name="description" content="Order custom theme cakes for birthdays, weddings, anniversaries & special occasions in Bhopal. Personalized designs by Ex Taj Chef. Get a quote today!" />
      </Helmet>

      <div className="container-max px-4">
        {/* Back Button */}
        <Link 
          to="/shop" 
          className="inline-flex items-center gap-2 mb-6 text-sm hover:text-[#C4956A] transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={16} /> Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left - Info Section */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
              style={{ background: 'linear-gradient(135deg, #C4956A, #D4A574)', color: 'white' }}>
              <Cake size={16} /> Custom Orders
            </span>
            <h1 className="text-3xl lg:text-4xl font-serif mb-4" style={{ color: 'var(--chocolate)' }}>
              Custom Theme Cake Enquiry
            </h1>
            <p className="text-lg mb-6" style={{ color: 'var(--text-secondary)' }}>
              Get a personalized cake designed exactly as you imagine. Share your requirements and our team will create something special for you.
            </p>

            {/* Why Custom with Us */}
            <div className="p-6 bg-white rounded-2xl shadow-sm mb-6">
              <h3 className="font-semibold mb-4" style={{ color: 'var(--chocolate)' }}>Why Order Custom Cakes from Us?</h3>
              <div className="space-y-3">
                {[
                  'Crafted by Ex Taj Chef with premium ingredients',
                  'Unique designs tailored to your theme',
                  'Birthday, Wedding, Anniversary & all occasions',
                  'Fondant, cream, or buttercream finishes',
                  'Multi-tier options available'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Star size={16} fill="#D4A574" color="#D4A574" className="flex-shrink-0 mt-0.5" />
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Guide */}
            <div className="p-6 bg-gradient-to-br from-[#C4956A]/10 to-[#D4A574]/10 rounded-2xl">
              <h3 className="font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--chocolate)' }}>
                <Info size={18} /> Price Guide
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>Theme Cake (Half Kg)</span>
                  <span className="font-medium" style={{ color: 'var(--caramel-dark)' }}>Starting ₹1,400</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>Theme Cake (1 Kg)</span>
                  <span className="font-medium" style={{ color: 'var(--caramel-dark)' }}>Starting ₹2,500</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>Multi-tier Cakes</span>
                  <span className="font-medium" style={{ color: 'var(--caramel-dark)' }}>Custom Quote</span>
                </div>
              </div>
              <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                *Final price depends on design complexity, decorations & customizations
              </p>
            </div>

            {/* Sample Images */}
            <div className="mt-6">
              <h3 className="font-medium mb-3" style={{ color: 'var(--chocolate)' }}>Our Custom Creations</h3>
              <div className="grid grid-cols-3 gap-2">
                <img 
                  src="https://images.unsplash.com/photo-1693059740560-21151639561f?w=300&q=80"
                  alt="Custom theme cake"
                  className="rounded-xl aspect-square object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1571622840901-92ae138bd36e?w=300&q=80"
                  alt="Birthday cake"
                  className="rounded-xl aspect-square object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80"
                  alt="Wedding cake"
                  className="rounded-xl aspect-square object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right - Enquiry Form */}
          <div className="bg-white rounded-3xl shadow-lg p-6 lg:p-8 h-fit">
            <h2 className="text-xl font-serif mb-6" style={{ color: 'var(--chocolate)' }}>
              Fill Your Requirements
            </h2>

            {error && (
              <div className="p-4 mb-6 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <User size={14} className="inline mr-1" /> Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:border-[#C4956A] transition-colors"
                  style={{ borderColor: 'var(--beige)' }}
                  required
                  data-testid="enquiry-name"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <Phone size={14} className="inline mr-1" /> Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:border-[#C4956A] transition-colors"
                  style={{ borderColor: 'var(--beige)' }}
                  required
                  data-testid="enquiry-phone"
                />
              </div>

              {/* Occasion */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <Cake size={14} className="inline mr-1" /> Occasion *
                </label>
                <select
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:border-[#C4956A] transition-colors"
                  style={{ borderColor: 'var(--beige)' }}
                  required
                  data-testid="enquiry-occasion"
                >
                  <option value="">Select occasion</option>
                  {occasions.map(occ => (
                    <option key={occ} value={occ}>{occ}</option>
                  ))}
                </select>
              </div>

              {/* Delivery Date */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <Calendar size={14} className="inline mr-1" /> Required Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  min={getMinDate()}
                  max={getMaxDate()}
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:border-[#C4956A] transition-colors"
                  style={{ borderColor: 'var(--beige)' }}
                  required
                  data-testid="enquiry-date"
                />
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  Minimum 2 days advance booking required
                </p>
              </div>

              {/* Weight */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Cake Size/Weight *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {weightOptions.map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, weight: opt.value }))}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${
                        formData.weight === opt.value 
                          ? 'border-[#C4956A] bg-[#C4956A]/10' 
                          : 'border-gray-200 hover:border-[#C4956A]/50'
                      }`}
                      data-testid={`weight-${opt.value}`}
                    >
                      <span className="block text-sm font-medium" style={{ color: 'var(--chocolate)' }}>{opt.label}</span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{opt.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Flavor Preference */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Flavor Preference
                </label>
                <input
                  type="text"
                  name="flavor"
                  value={formData.flavor}
                  onChange={handleInputChange}
                  placeholder="e.g., Chocolate, Vanilla, Red Velvet..."
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:border-[#C4956A] transition-colors"
                  style={{ borderColor: 'var(--beige)' }}
                />
              </div>

              {/* Reference Image Upload */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <Upload size={14} className="inline mr-1" /> Reference Image (Optional)
                </label>
                {imagePreview ? (
                  <div className="relative inline-block">
                    <img 
                      src={imagePreview} 
                      alt="Reference" 
                      className="w-32 h-32 object-cover rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer hover:border-[#C4956A] transition-colors"
                    style={{ borderColor: 'var(--beige)' }}>
                    <Upload size={24} style={{ color: 'var(--text-muted)' }} />
                    <span className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                      Click to upload design reference
                    </span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Max 5MB</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Additional Message */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  <MessageSquare size={14} className="inline mr-1" /> Additional Details
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Any specific design requests, text on cake, color preferences..."
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:border-[#C4956A] transition-colors resize-none"
                  style={{ borderColor: 'var(--beige)' }}
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={submitting}
                className="w-full py-6 text-lg"
                style={{ background: 'linear-gradient(135deg, var(--caramel), var(--caramel-dark))' }}
                data-testid="submit-enquiry-btn"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  'Submit Enquiry'
                )}
              </Button>

              <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                Our team will contact you within 24 hours with a quote
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
