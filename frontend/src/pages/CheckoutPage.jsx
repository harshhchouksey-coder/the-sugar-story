import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Truck, Calendar, Clock, CreditCard, ShieldCheck, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, deliveryCharge, total, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: 'Bhopal',
    pincode: '',
    deliveryDate: '',
    timeSlot: '',
    notes: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [deliverySettings, setDeliverySettings] = useState(null);
  const [availableDates, setAvailableDates] = useState([]);

  useEffect(() => {
    if (items.length === 0) {
      navigate('/shop');
      return;
    }
    fetchDeliverySettings();
    
    // Meta Pixel: Track InitiateCheckout event
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'InitiateCheckout', {
        content_ids: items.map(item => item.product_id),
        content_type: 'product',
        value: total,
        currency: 'INR',
        num_items: items.length
      });
    }
  }, [items, navigate]);

  const fetchDeliverySettings = async () => {
    try {
      const response = await axios.get(`${API}/delivery-settings`);
      setDeliverySettings(response.data);
      generateAvailableDates(response.data);
    } catch (error) {
      console.error('Error fetching delivery settings:', error);
    }
  };

  const generateAvailableDates = (settings) => {
    const dates = [];
    const today = new Date();
    
    // Start from tomorrow (no same day delivery)
    for (let i = 1; i <= (settings?.max_future_days || 7); i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        label: formatDateLabel(date, i)
      });
    }
    
    setAvailableDates(dates);
  };

  const formatDateLabel = (date, daysFromNow) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    const formatted = date.toLocaleDateString('en-IN', options);
    if (daysFromNow === 1) return `Tomorrow, ${formatted}`;
    return formatted;
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^[6-9]\d{9}$/.test(formData.phone)) newErrors.phone = 'Enter valid 10-digit phone';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter valid email';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.deliveryDate) newErrors.deliveryDate = 'Select delivery date';
    if (!formData.timeSlot) newErrors.timeSlot = 'Select time slot';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    
    try {
      // Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Failed to load payment gateway. Please try again.');
        setLoading(false);
        return;
      }
      
      // Create order
      const orderData = {
        customer: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          pincode: formData.pincode
        },
        delivery: {
          date: formData.deliveryDate,
          time_slot: formData.timeSlot,
          notes: formData.notes
        },
        items: items.map(item => ({
          product_id: item.product_id,
          name: item.weight ? `${item.name} (${item.weight})` : item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        }))
      };
      
      const response = await axios.post(`${API}/orders/create`, orderData);
      
      if (response.data.success) {
        // Open Razorpay checkout
        const options = {
          key: response.data.razorpay_key_id,
          amount: response.data.amount,
          currency: response.data.currency,
          name: 'The Sugar Story',
          description: `Order #${response.data.order_number}`,
          order_id: response.data.razorpay_order_id,
          prefill: {
            name: response.data.customer.name,
            email: response.data.customer.email,
            contact: response.data.customer.phone
          },
          theme: {
            color: '#C4956A'
          },
          handler: async function (paymentResponse) {
            try {
              // Verify payment
              const verifyResponse = await axios.post(`${API}/orders/verify-payment`, {
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
                order_id: response.data.order_id
              });
              
              if (verifyResponse.data.success) {
                clearCart();
                navigate(`/order-success/${response.data.order_id}`);
              }
            } catch (error) {
              alert('Payment verification failed. Please contact support.');
            }
          },
          modal: {
            ondismiss: function() {
              setLoading(false);
            }
          }
        };
        
        const razorpay = new window.Razorpay(options);
        razorpay.open();
      }
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to create order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen pt-20 pb-8" style={{ background: 'var(--cream)' }}>
      <div className="container-max px-4">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/shop')}
          className="flex items-center gap-2 mb-6 hover:opacity-70 transition-opacity"
          style={{ color: 'var(--text-secondary)' }}
        >
          <ArrowLeft size={20} />
          Back to Shop
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            <h1 className="text-2xl md:text-3xl font-serif" style={{ color: 'var(--chocolate)' }}>
              Checkout
            </h1>

            {/* Important Notice */}
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <AlertCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-amber-800">Orders accepted only through website</p>
                <p className="text-sm text-amber-700">WhatsApp is for enquiry only. Complete your order here with secure payment.</p>
              </div>
            </div>

            {/* Customer Details */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--chocolate)' }}>
                <span className="w-8 h-8 rounded-full bg-[#C4956A] text-white flex items-center justify-center text-sm">1</span>
                Customer Details
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-gray-200'}`}
                    style={{ background: 'var(--cream)' }}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500' : 'border-gray-200'}`}
                    style={{ background: 'var(--cream)' }}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                    style={{ background: 'var(--cream)' }}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--chocolate)' }}>
                <span className="w-8 h-8 rounded-full bg-[#C4956A] text-white flex items-center justify-center text-sm">2</span>
                Delivery Address
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Complete Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="House/Flat no., Street, Landmark"
                    rows={3}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.address ? 'border-red-500' : 'border-gray-200'}`}
                    style={{ background: 'var(--cream)' }}
                  />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>City</label>
                    <input
                      type="text"
                      value="Bhopal"
                      disabled
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-100"
                    />
                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Delivery in Bhopal only</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Pincode</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="462001"
                      maxLength={6}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200"
                      style={{ background: 'var(--cream)' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Schedule */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--chocolate)' }}>
                <span className="w-8 h-8 rounded-full bg-[#C4956A] text-white flex items-center justify-center text-sm">3</span>
                Delivery Schedule
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                    <Calendar size={16} />
                    Select Date *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {availableDates.map(date => (
                      <button
                        key={date.value}
                        type="button"
                        onClick={() => handleInputChange({ target: { name: 'deliveryDate', value: date.value } })}
                        className={`p-3 rounded-xl text-sm font-medium border transition-all ${
                          formData.deliveryDate === date.value
                            ? 'bg-[#C4956A] text-white border-[#C4956A]'
                            : 'border-gray-200 hover:border-[#C4956A]'
                        }`}
                      >
                        {date.label}
                      </button>
                    ))}
                  </div>
                  {errors.deliveryDate && <p className="text-red-500 text-xs mt-1">{errors.deliveryDate}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                    <Clock size={16} />
                    Select Time Slot *
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {deliverySettings?.time_slots?.map(slot => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => handleInputChange({ target: { name: 'timeSlot', value: slot.id } })}
                        className={`p-3 rounded-xl text-sm font-medium border transition-all ${
                          formData.timeSlot === slot.id
                            ? 'bg-[#C4956A] text-white border-[#C4956A]'
                            : 'border-gray-200 hover:border-[#C4956A]'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                  {errors.timeSlot && <p className="text-red-500 text-xs mt-1">{errors.timeSlot}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                    Order Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any special instructions for your order..."
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200"
                    style={{ background: 'var(--cream)' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--chocolate)' }}>
                Order Summary
              </h2>
              
              {/* Items */}
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map(item => (
                  <div key={item.product_id} className="flex justify-between text-sm">
                    <span className="flex-1" style={{ color: 'var(--text-secondary)' }}>
                      {item.name}{item.weight ? ` (${item.weight})` : ''} × {item.quantity}
                    </span>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4 space-y-2" style={{ borderColor: 'var(--beige)' }}>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Truck size={14} /> Delivery
                  </span>
                  <span style={{ color: deliveryCharge === 0 ? 'green' : 'inherit' }}>
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t" style={{ borderColor: 'var(--beige)' }}>
                  <span style={{ color: 'var(--chocolate)' }}>Total</span>
                  <span style={{ color: 'var(--caramel-dark)' }}>₹{total}</span>
                </div>
              </div>
              
              {/* Payment Button */}
              <Button
                onClick={handlePayment}
                disabled={loading}
                className="w-full mt-6 py-6 text-lg"
                style={{ background: 'linear-gradient(135deg, var(--caramel), var(--caramel-dark))' }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <CreditCard size={20} />
                    Pay ₹{total}
                  </span>
                )}
              </Button>
              
              {/* Trust Badges */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <ShieldCheck size={14} />
                Secure payment via Razorpay
              </div>
              
              <div className="mt-4 p-3 bg-gray-50 rounded-xl">
                <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
                  By placing this order, you agree that payment is mandatory. 
                  No Cash on Delivery available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
