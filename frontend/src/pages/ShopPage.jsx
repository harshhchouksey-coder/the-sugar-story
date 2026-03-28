import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Filter, X, ChevronDown, Sparkles, Package, Truck, ShieldCheck, Eye, Cake } from 'lucide-react';
import { useCart } from '../context/CartContext';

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

const CAKE_CATEGORIES = ['Cakes', 'Cheesecakes'];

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
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data);
      const uniqueCategories = [...new Set(response.data.map(p => p.category))];
      const sortedCategories = CATEGORY_ORDER.filter(cat => uniqueCategories.includes(cat));
      setCategories(sortedCategories);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Group cake/cheesecake weight variants by base name
  const displayProducts = useMemo(() => {
    const result = [];
    const cakeGroups = {};

    products.forEach(product => {
      if (CAKE_CATEGORIES.includes(product.category)) {
        const baseName = product.name.replace(/\s*\((Half Kg|1 Kg|2 Kg)\)\s*$/i, '').trim();
        if (!cakeGroups[baseName]) {
          cakeGroups[baseName] = {
            baseName,
            category: product.category,
            description: product.description,
            image: product.image,
            variants: {}
          };
        }
        if (product.name.toLowerCase().includes('half kg') || product.weight === '500g') {
          cakeGroups[baseName].variants['0.5'] = product;
        } else if (product.name.toLowerCase().includes('1 kg') || product.weight === '1kg') {
          cakeGroups[baseName].variants['1'] = product;
        }
      } else {
        result.push(product);
      }
    });

    Object.values(cakeGroups).forEach(group => {
      const defaultVariant = group.variants['1'] || group.variants['0.5'] || Object.values(group.variants)[0];
      if (!defaultVariant) return;
      result.push({
        id: `cake_group_${group.baseName.replace(/\s+/g, '_').toLowerCase()}`,
        name: group.baseName,
        category: group.category,
        image: defaultVariant.image || group.image,
        description: defaultVariant.description || group.description,
        price: defaultVariant.price,
        isCakeGroup: true,
        isThemeCake: group.baseName.toLowerCase().includes('theme'),
        variants: group.variants
      });
    });

    return result;
  }, [products]);

  const filteredProducts = selectedCategory === 'all'
    ? displayProducts
    : displayProducts.filter(p => p.category === selectedCategory);

  const groupedByCategory = {};
  filteredProducts.forEach(product => {
    if (!groupedByCategory[product.category]) {
      groupedByCategory[product.category] = [];
    }
    groupedByCategory[product.category].push(product);
  });

  const handleAddToCart = (productData) => {
    addItem({
      id: productData.id,
      name: productData.name,
      price: productData.price,
      image: productData.image,
      min_quantity: productData.min_quantity || 1,
      selectedWeight: productData.selectedWeight || null
    }, 1);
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
                    data-testid="filter-all"
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-[#C4956A] text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    All Products ({displayProducts.length})
                  </button>
                </li>
                {categories.map(cat => (
                  <li key={cat}>
                    <button
                      onClick={() => setSelectedCategory(cat)}
                      data-testid={`filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === cat
                          ? 'bg-[#C4956A] text-white'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {cat} ({displayProducts.filter(p => p.category === cat).length})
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
              data-testid="mobile-filter-btn"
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
                  <button onClick={() => setMobileFilterOpen(false)} data-testid="close-mobile-filter">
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
                      All Products ({displayProducts.length})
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
                        {cat} ({displayProducts.filter(p => p.category === cat).length})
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
              CATEGORY_ORDER.map(category => {
                const categoryProducts = groupedByCategory[category];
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
  const [selectedWeight, setSelectedWeight] = useState('1');
  const { items } = useCart();

  const isCake = !!product.isCakeGroup;
  const isThemeCake = !!product.isThemeCake;

  // Check if product (or any cake variant) is in cart
  const isInCart = isCake
    ? Object.values(product.variants || {}).some(v => items.some(i => i.product_id === v.id))
    : items.some(i => i.product_id === product.id);

  // Price updates instantly based on selected weight
  const currentPrice = (isCake && !isThemeCake)
    ? (product.variants?.[selectedWeight]?.price || product.price)
    : product.price;

  const isBestseller = !isCake && product.id && (parseInt(product.id.slice(-1), 16) % 5 === 0);

  const handleAdd = () => {
    if (isCake && !isThemeCake) {
      const variant = product.variants?.[selectedWeight];
      if (!variant) return;
      onAddToCart({
        id: variant.id,
        name: product.name,
        price: variant.price,
        image: variant.image || product.image,
        selectedWeight: selectedWeight === '0.5' ? '0.5 Kg' : `${selectedWeight} Kg`,
        min_quantity: 1
      });
    } else {
      onAddToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        min_quantity: product.min_quantity || 1
      });
    }
  };

  const productLink = isThemeCake
    ? '/custom-cake'
    : isCake
      ? `/product/${(product.variants?.['0.5'] || Object.values(product.variants || {})[0])?.id}`
      : `/product/${product.id}`;

  // Type label
  const typeLabel = isCake ? 'Cake' : (product.category === 'Jar Cakes' ? 'Jar Dessert' : product.category);
  const typeLabelColor = isCake ? 'bg-pink-100 text-pink-700' : 'bg-amber-100 text-amber-700';

  return (
    <div className="bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group" data-testid={`product-card-${product.id}`}>
      {/* Image */}
      <Link to={productLink} className="block">
        <div className="relative h-32 sm:h-36 md:h-44 overflow-hidden">
          <img
            src={product.image || 'https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Type Label */}
          <span className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded-full ${typeLabelColor}`}
            data-testid={`type-label-${product.id}`}>
            {typeLabel}
          </span>

          {/* Right-side badges */}
          {isThemeCake && (
            <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold text-white rounded-full"
              style={{ background: 'linear-gradient(135deg, #C4956A, #A67B5B)' }}>
              CUSTOM
            </span>
          )}
          {isBestseller && !isInCart && (
            <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold text-white rounded-full"
              style={{ background: 'linear-gradient(135deg, #FF6B6B, #EE5A5A)' }}>
              BEST
            </span>
          )}
          {isInCart && !isThemeCake && (
            <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] bg-green-500 text-white rounded-full font-bold">
              IN CART
            </span>
          )}

          {/* Hover overlay - desktop */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center justify-center">
            <span className="flex items-center gap-1 text-white text-sm font-medium">
              <Eye size={16} /> {isThemeCake ? 'Get Quote' : 'View Details'}
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-3 md:p-4">
        <Link to={productLink}>
          <h3 className="font-semibold text-sm mb-1 line-clamp-1 hover:text-[#C4956A] transition-colors" style={{ color: 'var(--chocolate)' }}>
            {product.name}
          </h3>
        </Link>
        <p className="text-xs mb-2 line-clamp-1 hidden sm:block" style={{ color: 'var(--text-muted)' }}>
          {product.description}
        </p>

        {/* Price row */}
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-lg md:text-xl font-bold" style={{ color: 'var(--caramel-dark)' }} data-testid={`price-${product.id}`}>
            ₹{currentPrice}
          </span>
          {!isCake && product.weight && (
            <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>/ {product.weight}</span>
          )}
        </div>

        {/* Weight Selector - Only for non-theme cakes */}
        {isCake && !isThemeCake && product.variants && (
          <div className="flex gap-1.5 mb-3" data-testid={`weight-selector-${product.id}`}>
            {Object.entries(product.variants)
              .sort(([a], [b]) => parseFloat(a) - parseFloat(b))
              .map(([weight]) => (
              <button
                key={weight}
                onClick={() => setSelectedWeight(weight)}
                className={`flex-1 py-1.5 sm:py-2 text-xs font-semibold rounded-lg border-2 transition-all ${
                  selectedWeight === weight
                    ? 'border-[#C4956A] bg-[#C4956A] text-white shadow-sm'
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
                data-testid={`weight-opt-${weight}-${product.id}`}
              >
                {weight === '0.5' ? '½ Kg' : `${weight} Kg`}
              </button>
            ))}
          </div>
        )}

        {/* CTA Button */}
        {isThemeCake ? (
          <Link
            to="/custom-cake"
            className="w-full py-2.5 md:py-3 text-sm font-bold text-white rounded-xl flex items-center justify-center gap-2 active:scale-[0.97] transition-all shadow-md hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, #C4956A, #A67B5B)' }}
            data-testid={`get-quote-${product.id}`}
          >
            <Cake size={16} /> Get Quote
          </Link>
        ) : (
          <button
            onClick={handleAdd}
            className="w-full py-2.5 md:py-3 text-sm font-bold text-white rounded-xl flex items-center justify-center gap-2 active:scale-[0.97] transition-all shadow-md hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, #2D6A4F, #40916C)' }}
            data-testid={`add-to-cart-${product.id}`}
          >
            <ShoppingCart size={16} /> Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
