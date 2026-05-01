import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, Package, Calendar, Clock, MapPin, Phone, Mail, ArrowRight, Home } from 'lucide-react';
import { Button } from '../components/ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function OrderSuccessPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`${API}/orders/${orderId}`);
      setOrder(response.data);
      
      // Meta Pixel: Track Purchase event
      if (typeof window !== 'undefined' && window.fbq && response.data) {
        const orderData = response.data;
        window.fbq('track', 'Purchase', {
          content_ids: orderData.items?.map(item => item.product_id) || [],
          content_type: 'product',
          value: orderData.total || 0,
          currency: 'INR',
          num_items: orderData.items?.length || 0
        });
      }
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getTimeSlotLabel = (slot) => {
    const slots = {
      morning: 'Morning (9 AM - 12 PM)',
      afternoon: 'Afternoon (12 PM - 4 PM)',
      evening: 'Evening (4 PM - 8 PM)'
    };
    return slots[slot] || slot;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--cream)' }}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#C4956A] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p style={{ color: 'var(--text-muted)' }}>Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--cream)' }}>
        <div className="text-center">
          <p className="text-xl mb-4">Order not found</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-8" style={{ background: 'var(--cream)' }}>
      <div className="container-max px-4">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center" 
              style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>
              <CheckCircle size={48} className="text-white" />
            </div>
            <h1 className="text-3xl font-serif mb-2" style={{ color: 'var(--chocolate)' }}>
              Order Confirmed!
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Thank you for ordering from The Sugar Story
            </p>
          </div>

          {/* Order Number */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 text-center">
            <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>Order Number</p>
            <p className="text-2xl font-bold" style={{ color: 'var(--caramel-dark)' }}>
              {order.order_number}
            </p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
              A confirmation will be sent to {order.customer?.email}
            </p>
          </div>

          {/* Order Details */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--chocolate)' }}>
              <Package size={20} style={{ color: 'var(--caramel)' }} />
              Order Details
            </h2>
            
            <div className="space-y-3">
              {order.items?.map((item, index) => (
                <div key={index} className="flex justify-between py-2 border-b last:border-0" style={{ borderColor: 'var(--beige)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden">
                      <img 
                        src={item.image || 'https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=100&q=80'} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{item.name}</p>
                      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t space-y-2" style={{ borderColor: 'var(--beige)' }}>
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--text-muted)' }}>Delivery</span>
                <span style={{ color: order.delivery_charge === 0 ? 'green' : 'inherit' }}>
                  {order.delivery_charge === 0 ? 'FREE' : `₹${order.delivery_charge}`}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t" style={{ borderColor: 'var(--beige)' }}>
                <span style={{ color: 'var(--chocolate)' }}>Total Paid</span>
                <span style={{ color: 'var(--caramel-dark)' }}>₹{order.total}</span>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--chocolate)' }}>
              Delivery Information
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Calendar size={20} style={{ color: 'var(--caramel)' }} className="mt-0.5" />
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Delivery Date</p>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    {formatDate(order.delivery?.date)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock size={20} style={{ color: 'var(--caramel)' }} className="mt-0.5" />
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Time Slot</p>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    {getTimeSlotLabel(order.delivery?.time_slot)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 md:col-span-2">
                <MapPin size={20} style={{ color: 'var(--caramel)' }} className="mt-0.5" />
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Delivery Address</p>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    {order.customer?.address}, {order.customer?.city}
                  </p>
                </div>
              </div>
            </div>
            
            {order.delivery?.notes && (
              <div className="mt-4 p-3 bg-gray-50 rounded-xl">
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Order Notes:</p>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{order.delivery.notes}</p>
              </div>
            )}
          </div>

          {/* Customer Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
            <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--chocolate)' }}>
              Contact Details
            </h2>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone size={18} style={{ color: 'var(--caramel)' }} />
                <span>{order.customer?.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} style={{ color: 'var(--caramel)' }} />
                <span>{order.customer?.email}</span>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="text-center p-6 rounded-2xl mb-8" style={{ background: 'linear-gradient(135deg, var(--cream-dark), var(--beige))' }}>
            <p className="text-lg font-serif mb-2" style={{ color: 'var(--chocolate)' }}>
              "Thank you for ordering from The Sugar Story"
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              Your order will be freshly prepared and delivered on time.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* WhatsApp Share */}
            {order && (
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `My order from The Sugar Story is confirmed! 🎂\n\nOrder #${order.order_number}\nTotal: ₹${order.total}\nDelivery: ${order.delivery?.date} (${order.delivery?.time_slot})\n\nItems:\n${order.items?.map(i => `• ${i.name} x${i.quantity}`).join('\n')}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-semibold transition-all active:scale-[0.97]"
                style={{ background: '#25D366' }}
                data-testid="whatsapp-share-btn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Share on WhatsApp
              </a>
            )}
            <Button 
              onClick={() => navigate('/shop')}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ArrowRight size={18} />
              Continue Shopping
            </Button>
            <Button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
              style={{ background: 'var(--caramel)' }}
            >
              <Home size={18} />
              Go to Homepage
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
