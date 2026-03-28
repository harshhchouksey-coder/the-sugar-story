import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Plus, Minus, Filter, X, ChevronDown, Sparkles, Package, Truck, ShieldCheck, Eye, Cake } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CATEGORY_ORDER = [
  'Jar Cakes',
  'Brownies',
  'Tea Cakes',
  'Muffins',
  'Donuts',
  'Cookies',
  'Cakes',
  'Cheesecakes'
];

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { addItem, openCart } = useCart();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchProducts();
    // Check for category in URL params
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data);
      
      // Extract unique categories in correct order
      const uniqueCategories = [...new Set(response.data.map(p => p.category))];
      const sortedCategories = CATEGORY_ORDER.filter(cat => uniqueCategories.includes(cat));
      setCategories(sortedCategories);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  // Group products by category for display
  const groupedProducts = {};
  filteredProducts.forEach(product => {
    if (!groupedProducts[product.category]) {
      groupedProducts[product.category] = [];
    }
    groupedProducts[product.category].push(product);
  });

  const handleAddToCart = (product) => {
    addItem(product, product.min_quantity || 1);
    openCart();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--cream)' }}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#C4956A] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p style={{ color: 'var(--text-muted)' }}>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      <Helmet>
        <title>Shop Cakes & Desserts Online | The Sugar Story Bhopal</title>
        <meta name="description" content="Browse 70+ premium desserts - jar cakes, brownies, cheesecakes, cookies & custom cakes. Order online with secure payment. Free delivery above ₹1000 in Bhopal." />
        <link rel="canonical" href="https://thesugarstory.co.in/shop" />
      </Helmet>
      
      {/* Hero Banner */}
      <div className="pt-20 pb-8 px-4" style={{ background: 'linear-gradient(135deg, var(--cream-dark) 0%, var(--beige) 100%)' }}>
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" 
              style={{ background: 'linear-gradient(135deg, #C4956A, #D4A574)', color: 'white' }}>
              <Sparkles size={16} />
              Order Online
            </span>
            <h1 className="text-3xl md:text-4xl font-serif mb-4" style={{ color: 'var(--chocolate)' }}>
              Shop Our Desserts
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Browse our complete menu and order online for delivery across Bhopal
            </p>
          </div>
          
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
              <Truck size={18} style={{ color: 'var(--caramel)' }} />
              <span className="text-sm font-medium">Free Delivery above ₹1000</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
              <ShieldCheck size={18} style={{ color: 'var(--caramel)' }} />
              <span className="text-sm font-medium">Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
              <Package size={18} style={{ color: 'var(--caramel)' }} />
              <span className="text-sm font-medium">Freshly Prepared</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-max px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold mb-4" style={{ color: 'var(--chocolate)' }}>Categories</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === 'all' 
                        ? 'bg-[#C4956A] text-white' 
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    All Products ({products.length})
                  </button>
                </li>
                {categories.map(cat => (
                  <li key={cat}>
                    <button
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === cat 
                          ? 'bg-[#C4956A] text-white' 
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {cat} ({products.filter(p => p.category === cat).length})
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <div className="lg:hidden sticky top-20 z-40 bg-[var(--cream)] py-3 -mx-4 px-4">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-xl shadow-sm"
            >
              <span className="flex items-center gap-2">
                <Filter size={18} style={{ color: 'var(--caramel)' }} />
                <span className="font-medium">
                  {selectedCategory === 'all' ? 'All Categories' : selectedCategory}
                </span>
              </span>
              <ChevronDown size={18} />
            </button>
          </div>

          {/* Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFilterOpen(false)} />
              <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>Categories</h3>
                  <button onClick={() => setMobileFilterOpen(false)}>
                    <X size={24} />
                  </button>
                </div>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => { setSelectedCategory('all'); setMobileFilterOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                        selectedCategory === 'all' 
                          ? 'bg-[#C4956A] text-white' 
                          : 'bg-gray-100'
                      }`}
                    >
                      All Products ({products.length})
                    </button>
                  </li>
                  {categories.map(cat => (
                    <li key={cat}>
                      <button
                        onClick={() => { setSelectedCategory(cat); setMobileFilterOpen(false); }}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                          selectedCategory === cat 
                            ? 'bg-[#C4956A] text-white' 
                            : 'bg-gray-100'
                        }`}
                      >
                        {cat} ({products.filter(p => p.category === cat).length})
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <main className="flex-1">
            {selectedCategory === 'all' ? (
              // Show grouped by category
              CATEGORY_ORDER.map(category => {
                const categoryProducts = groupedProducts[category];
                if (!categoryProducts || categoryProducts.length === 0) return null;
                
                return (
                  <div key={category} className="mb-12">
                    <h2 className="text-2xl font-serif mb-6" style={{ color: 'var(--chocolate)' }}>
                      {category}
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                      {categoryProducts.map(product => (
                        <ProductCard 
                          key={product.id} 
                          product={product} 
                          onAddToCart={handleAddToCart}
                        />
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              // Show filtered products
              <div>
                <h2 className="text-2xl font-serif mb-6" style={{ color: 'var(--chocolate)' }}>
                  {selectedCategory}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(product.min_quantity || 1);
  const { items } = useCart();
  
  const cartItem = items.find(item => item.product_id === product.id);
  const isInCart = !!cartItem;
  
  // Check if this is a theme cake (needs custom enquiry)
  const isThemeCake = product.name?.toLowerCase().includes('theme') && product.category === 'Cakes';
  
  // Random bestseller (for demo - in production this would come from backend)
  const isBestseller = product.id && (parseInt(product.id.slice(-1), 16) % 5 === 0);
  const isLimitedStock = product.id && (parseInt(product.id.slice(-1), 16) % 7 === 0);

  const handleQuantityChange = (delta) => {
    const newQty = quantity + delta;
    if (newQty >= (product.min_quantity || 1)) {
      setQuantity(newQty);
    }
  };

  return (
    <div className="bg-white rounded-2xl md:rounded-2xl rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
      {/* Image - Clickable to Product Detail */}
      <Link to={isThemeCake ? "/custom-cake" : `/product/${product.id}`} className="block">
        <div className="relative h-32 sm:h-36 md:h-44 overflow-hidden">
          <img 
            src={product.image || 'https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80'} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Badges */}
          {isBestseller && !isInCart && !isThemeCake && (
            <span className="badge-bestseller">Bestseller</span>
          )}
          {isLimitedStock && !isBestseller && !isInCart && (
            <span className="absolute top-2 left-2 badge-limited">Few Left!</span>
          )}
          {product.weight && (
            <span className="absolute top-2 right-2 px-2 py-0.5 text-xs bg-white/90 rounded-full font-medium">
              {product.weight}
            </span>
          )}
          {isInCart && (
            <span className="absolute top-2 left-2 px-2 py-1 text-xs bg-green-500 text-white rounded-full font-medium">
              ✓ In Cart
            </span>
          )}
          {isThemeCake && (
            <span className="absolute top-2 left-2 px-2 py-1 text-xs text-white rounded-full font-medium"
              style={{ background: 'linear-gradient(135deg, #C4956A, #A67B5B)' }}>
              Custom
            </span>
          )}
          {/* View Details Overlay - Desktop only */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center justify-center">
            <span className="flex items-center gap-1 text-white text-sm font-medium">
              <Eye size={16} /> {isThemeCake ? 'Get Quote' : 'View Details'}
            </span>
          </div>
        </div>
      </Link>
      
      {/* Content */}
      <div className="p-3 md:p-4">
        <Link to={isThemeCake ? "/custom-cake" : `/product/${product.id}`}>
          <h3 className="font-medium text-sm mb-1 line-clamp-1 hover:text-[#C4956A] transition-colors" style={{ color: 'var(--chocolate)' }}>
            {product.name}
          </h3>
        </Link>
        <p className="text-xs mb-2 line-clamp-1 hidden sm:block" style={{ color: 'var(--text-muted)' }}>
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-2">
          <span className="text-base md:text-lg font-bold" style={{ color: 'var(--caramel-dark)' }}>
            ₹{product.price}
          </span>
          {product.min_quantity > 1 && (
            <span className="text-xs px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded">
              Min: {product.min_quantity}
            </span>
          )}
        </div>
        
        {/* Quantity & Add to Cart - Different for Theme Cakes */}
        {isThemeCake ? (
          <Link 
            to="/custom-cake"
            className="w-full py-2.5 text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-95"
            style={{ background: 'var(--caramel)', color: 'white' }}
          >
            <Cake size={14} /> Get Quote
          </Link>
        ) : (
          <div className="flex items-center gap-2">
            {/* Quantity selector - hidden on mobile for cleaner look */}
            <div className="hidden sm:flex items-center border rounded-lg overflow-hidden" style={{ borderColor: 'var(--beige)' }}>
              <button 
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= (product.min_quantity || 1)}
                className="p-1.5 hover:bg-gray-100 disabled:opacity-50"
                data-testid={`decrease-qty-${product.id}`}
              >
                <Minus size={12} />
              </button>
              <span className="px-2 text-sm font-medium">{quantity}</span>
              <button 
                onClick={() => handleQuantityChange(1)}
                className="p-1.5 hover:bg-gray-100"
                data-testid={`increase-qty-${product.id}`}
              >
                <Plus size={12} />
              </button>
            </div>
            <Button 
              onClick={() => onAddToCart({ ...product, quantity })}
              className="flex-1 text-sm py-2.5 rounded-xl active:scale-95 transition-transform"
              style={{ background: 'var(--caramel)' }}
              data-testid={`add-to-cart-${product.id}`}
            >
              <ShoppingCart size={14} className="mr-1" />
              <span className="sm:hidden">Add</span>
              <span className="hidden sm:inline">Add to Cart</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
      </div>
    </div>
  );
}
