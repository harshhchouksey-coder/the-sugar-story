import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Sparkles, ArrowLeft, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ShopHeader() {
  const navigate = useNavigate();
  const { itemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container-max px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C4956A] to-[#A67B5B] flex items-center justify-center">
            <Sparkles size={20} className="text-white" />
          </div>
          <span className="font-serif text-xl font-semibold hidden sm:block" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--chocolate)' }}>
            The Sugar Story
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            to="/" 
            className="text-sm font-medium transition-colors hover:text-[#C4956A]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Home
          </Link>
          <Link 
            to="/shop" 
            className="text-sm font-medium transition-colors hover:text-[#C4956A]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Shop
          </Link>
          <a 
            href="/#menu" 
            className="text-sm font-medium transition-colors hover:text-[#C4956A]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Menu
          </a>
          <a 
            href="/#contact" 
            className="text-sm font-medium transition-colors hover:text-[#C4956A]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Contact
          </a>
        </nav>

        {/* Cart Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={openCart}
            className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
            data-testid="cart-button"
          >
            <ShoppingCart size={24} style={{ color: 'var(--chocolate)' }} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs font-bold text-white rounded-full"
                style={{ background: 'var(--caramel)' }}>
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t" style={{ borderColor: 'var(--beige)' }}>
          <nav className="flex flex-col p-4 space-y-3">
            <Link 
              to="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium py-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium py-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Shop
            </Link>
            <a 
              href="/#menu" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium py-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Menu
            </a>
            <a 
              href="/#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium py-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
