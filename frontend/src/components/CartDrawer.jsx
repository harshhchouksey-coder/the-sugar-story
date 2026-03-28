import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    deliveryCharge,
    total,
    amountForFreeDelivery,
    freeDeliveryThreshold
  } = useCart();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={closeCart}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--beige)' }}>
          <h2 className="text-xl font-serif font-semibold flex items-center gap-2" style={{ color: 'var(--chocolate)' }}>
            <ShoppingBag size={24} style={{ color: 'var(--caramel)' }} />
            Your Cart
          </h2>
          <button 
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={64} className="mx-auto mb-4 opacity-20" />
              <p className="text-lg font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                Your cart is empty
              </p>
              <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                Add some delicious desserts!
              </p>
              <Button 
                onClick={() => { closeCart(); navigate('/shop'); }}
                style={{ background: 'var(--caramel)' }}
              >
                Browse Products
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div 
                  key={item.product_id}
                  className="flex gap-4 p-3 bg-gray-50 rounded-xl"
                >
                  {/* Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={item.image || 'https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=200&q=80'}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm mb-1 truncate" style={{ color: 'var(--chocolate)' }}>
                      {item.name}
                      {item.weight && (
                        <span className="ml-1 text-xs font-normal text-pink-600">({item.weight})</span>
                      )}
                    </h4>
                    <p className="text-sm font-bold mb-2" style={{ color: 'var(--caramel-dark)' }}>
                      ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                    </p>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center border rounded-lg overflow-hidden" style={{ borderColor: 'var(--beige)' }}>
                        <button 
                          onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                          className="p-1.5 hover:bg-gray-100"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                          className="p-1.5 hover:bg-gray-100"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeItem(item.product_id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-4 space-y-4" style={{ borderColor: 'var(--beige)', background: 'var(--cream)' }}>
            {/* Free Delivery Message */}
            {amountForFreeDelivery > 0 ? (
              <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-xl text-amber-700">
                <Truck size={18} />
                <span className="text-sm">
                  Add <strong>₹{amountForFreeDelivery}</strong> more for FREE delivery!
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl text-green-700">
                <Truck size={18} />
                <span className="text-sm font-medium">
                  🎉 You are eligible for FREE delivery!
                </span>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                <span style={{ color: 'var(--text-primary)' }}>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--text-muted)' }}>Delivery</span>
                <span style={{ color: deliveryCharge === 0 ? 'green' : 'var(--text-primary)' }}>
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t" style={{ borderColor: 'var(--beige)' }}>
                <span style={{ color: 'var(--chocolate)' }}>Total</span>
                <span style={{ color: 'var(--caramel-dark)' }}>₹{total}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button 
              onClick={handleCheckout}
              className="w-full py-6 text-lg"
              style={{ background: 'linear-gradient(135deg, var(--caramel), var(--caramel-dark))' }}
            >
              Proceed to Checkout
              <ArrowRight size={20} className="ml-2" />
            </Button>
            
            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              Secure checkout • Delivery in Bhopal only
            </p>
          </div>
        )}
      </div>
    </>
  );
}
