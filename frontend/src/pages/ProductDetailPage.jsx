import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import axios from 'axios';
import { ShoppingCart, ArrowLeft, Plus, Minus, Truck, ShieldCheck, Package, Check, Star, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addItem, openCart, items } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/products/${productId}`);
      setProduct(response.data);
      setQuantity(response.data.min_quantity || 1);
      
      // Fetch related products from same category
      const allProducts = await axios.get(`${API}/products`);
      const related = allProducts.data
        .filter(p => p.category === response.data.category && p.id !== productId)
        .slice(0, 4);
      setRelatedProducts(related);
    } catch (error) {
      console.error('Error fetching product:', error);
      navigate('/shop');
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQty = quantity + delta;
    if (newQty >= (product?.min_quantity || 1)) {
      setQuantity(newQty);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addItem({ ...product, quantity });
      openCart();
    }
  };

  const handleBuyNow = () => {
    if (product) {
      addItem({ ...product, quantity });
      navigate('/checkout');
    }
  };

  const isInCart = items.some(item => item.product_id === productId);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20" style={{ background: 'var(--cream)' }}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#C4956A] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p style={{ color: 'var(--text-muted)' }}>Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="min-h-screen pt-20 pb-12" style={{ background: 'var(--cream)' }}>
      <Helmet>
        <title>{product.name} | The Sugar Story Bhopal</title>
        <meta name="description" content={`Order ${product.name} online in Bhopal. ${product.description}. Price: ₹${product.price}. Free delivery above ₹1000.`} />
      </Helmet>

      <div className="container-max px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
          <Link to="/" className="hover:text-[#C4956A]">Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-[#C4956A]">Shop</Link>
          <ChevronRight size={14} />
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#C4956A]">{product.category}</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--chocolate)' }}>{product.name}</span>
        </nav>

        {/* Product Detail */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden bg-white shadow-lg aspect-square">
              <img 
                src={product.image || 'https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=800&q=80'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {isInCart && (
                <span className="absolute top-4 left-4 px-3 py-1.5 bg-green-500 text-white text-sm font-medium rounded-full">
                  In Cart
                </span>
              )}
              {product.weight && (
                <span className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 text-sm font-medium rounded-full shadow">
                  {product.weight}
                </span>
              )}
            </div>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm">
                <Truck size={24} style={{ color: 'var(--caramel)' }} />
                <span className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>Free Delivery ₹1000+</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm">
                <ShieldCheck size={24} style={{ color: 'var(--caramel)' }} />
                <span className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>Secure Payment</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm">
                <Package size={24} style={{ color: 'var(--caramel)' }} />
                <span className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>Freshly Made</span>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                style={{ background: 'var(--beige)', color: 'var(--chocolate)' }}>
                {product.category}
              </span>
              <h1 className="text-3xl lg:text-4xl font-serif mb-3" style={{ color: 'var(--chocolate)' }}>
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={18} fill="#D4A574" color="#D4A574" />
                  ))}
                </div>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>Premium Quality</span>
              </div>
              <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                {product.description || 'Freshly made with premium ingredients. Perfect for any occasion.'}
              </p>
            </div>

            {/* Price */}
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-4xl font-bold" style={{ color: 'var(--caramel-dark)' }}>
                  ₹{product.price}
                </span>
                {product.weight && (
                  <span className="text-lg" style={{ color: 'var(--text-muted)' }}>/ {product.weight}</span>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Quantity
                  {product.min_quantity > 1 && (
                    <span className="ml-2 text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded">
                      Min: {product.min_quantity}
                    </span>
                  )}
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 rounded-xl overflow-hidden" style={{ borderColor: 'var(--beige)' }}>
                    <button 
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= (product.min_quantity || 1)}
                      className="p-3 hover:bg-gray-100 disabled:opacity-50 transition-colors"
                      data-testid="decrease-qty"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="px-6 text-xl font-medium" style={{ color: 'var(--chocolate)' }}>
                      {quantity}
                    </span>
                    <button 
                      onClick={() => handleQuantityChange(1)}
                      className="p-3 hover:bg-gray-100 transition-colors"
                      data-testid="increase-qty"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                  <span className="text-lg font-medium" style={{ color: 'var(--text-muted)' }}>
                    = ₹{product.price * quantity}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button 
                  onClick={handleBuyNow}
                  className="w-full py-6 text-lg"
                  style={{ background: 'linear-gradient(135deg, var(--caramel), var(--caramel-dark))' }}
                  data-testid="buy-now-btn"
                >
                  Buy Now
                </Button>
                <Button 
                  onClick={handleAddToCart}
                  variant="outline"
                  className="w-full py-6 text-lg border-2"
                  style={{ borderColor: 'var(--caramel)', color: 'var(--caramel-dark)' }}
                  data-testid="add-to-cart-btn"
                >
                  <ShoppingCart size={20} className="mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3">
              {[
                'Freshly prepared on order',
                'Premium quality ingredients',
                'Delivery across Bhopal',
                'Secure online payment'
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Check size={18} style={{ color: 'var(--caramel)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-serif mb-6" style={{ color: 'var(--chocolate)' }}>
              More from {product.category}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map(relProduct => (
                <Link 
                  key={relProduct.id}
                  to={`/product/${relProduct.id}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
                >
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={relProduct.image || 'https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=400&q=80'}
                      alt={relProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-sm mb-1 line-clamp-1" style={{ color: 'var(--chocolate)' }}>
                      {relProduct.name}
                    </h3>
                    <p className="font-bold" style={{ color: 'var(--caramel-dark)' }}>₹{relProduct.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
