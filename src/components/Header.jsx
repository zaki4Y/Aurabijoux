import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createCheckoutSession } from '../services/checkout';

const Header = () => {
  const { getTotalItems, items: cartItems, removeFromCart, getTotalPrice } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
      setShowSearch(false);
    }
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    try {
      window.location.href = await createCheckoutSession(cartItems);
    } catch (error) {
      console.error('Error:', error);
      alert(`Checkout Error: ${error.message}. Is the backend server running on port 4242?`);
    }
  };

  return (
    <>
      <header className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 bg-white/80 dark:bg-neutral-800/80 glass-strong backdrop-blur-xl rounded-3xl sm:rounded-full shadow-glow px-4 sm:px-8 py-3 sm:py-4 w-[calc(100vw-1rem)] sm:w-[calc(100vw-3rem)] max-w-5xl border border-white/30 dark:border-neutral-700/60 animate-fade-in-down">
        <div className="flex items-center justify-between w-full gap-3">
          {/* Logo */}
          <Link to="/" className="shrink-0 group" aria-label="Aura home">
            <h1 className="text-xl sm:text-2xl font-serif font-medium text-neutral-900 dark:text-primary-100 transition-all duration-300 group-hover:text-primary-500 group-hover:scale-105 cursor-pointer">Aura</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center space-x-xl">
            <Link to="/collections" className="text-neutral-700 dark:text-neutral-100 hover:text-primary-500 dark:hover:text-primary-300 transition-all duration-300 font-medium relative group">
              Collections
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/category/rings" className="text-neutral-700 dark:text-neutral-100 hover:text-primary-500 dark:hover:text-primary-300 transition-all duration-300 font-medium relative group">
              Rings
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/category/necklaces" className="text-neutral-700 dark:text-neutral-100 hover:text-primary-500 dark:hover:text-primary-300 transition-all duration-300 font-medium relative group">
              Necklaces
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/category/earrings" className="text-neutral-700 dark:text-neutral-100 hover:text-primary-500 dark:hover:text-primary-300 transition-all duration-300 font-medium relative group">
              Earrings
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/about" className="text-neutral-700 dark:text-neutral-100 hover:text-primary-500 dark:hover:text-primary-300 transition-all duration-300 font-medium relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-6">
            {/* Dark mode toggle button */}

            {/* Search icon */}
            {/* Search icon */}
            <div className="relative flex items-center">
              {showSearch && (
                <form onSubmit={handleSearchSubmit} className="fixed inset-x-4 top-20 z-[60] sm:absolute sm:inset-x-auto sm:right-10 sm:top-full sm:mt-3 sm:w-64">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    autoFocus
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-lg animate-fade-in"
                  />
                </form>
              )}
              <button 
                onClick={() => setShowSearch(!showSearch)}
                aria-label={showSearch ? 'Close search' : 'Open search'}
                aria-expanded={showSearch}
                className="p-2 text-neutral-700 dark:text-neutral-100 hover:text-primary-500 transition-all duration-300 hover:scale-110 hover:rotate-12 rounded-full hover:bg-primary-500/10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
            {/* Cart */}
            <button onClick={toggleCart} aria-label={`Open cart${getTotalItems() > 0 ? `, ${getTotalItems()} items` : ''}`} className="relative p-2 text-neutral-700 dark:text-neutral-100 hover:text-primary-500 dark:hover:text-primary-300 transition-all duration-300 hover:scale-110 rounded-full hover:bg-primary-500/10"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" /></svg>{getTotalItems() > 0 && (<span aria-hidden="true" className="absolute -top-1 -right-1 bg-primary-500 text-neutral-100 text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center animate-pulse-soft shadow-glow">{getTotalItems()}</span>)}</button>
            {/* Mobile menu button */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMobileMenuOpen} aria-controls="mobile-navigation" className="lg:hidden p-2 text-neutral-700 dark:text-neutral-100 hover:text-primary-500 dark:hover:text-primary-300 transition-colors duration-300"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} /></svg></button>
          </div>
        </div>
        {/* Mobile Navigation */}
        <div id="mobile-navigation" className={`${isMobileMenuOpen ? 'block animate-fade-in' : 'hidden'} lg:hidden mt-3 border-t border-neutral-300/70 dark:border-neutral-700/70 pt-2`}>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <Link to="/collections" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl px-3 py-3 text-neutral-700 dark:text-neutral-100 hover:bg-primary-500/10 hover:text-primary-500 dark:hover:text-primary-300 transition-colors duration-300 font-medium">Collections</Link>
              <Link to="/category/rings" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl px-3 py-3 text-neutral-700 dark:text-neutral-100 hover:bg-primary-500/10 hover:text-primary-500 dark:hover:text-primary-300 transition-colors duration-300 font-medium">Rings</Link>
              <Link to="/category/necklaces" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl px-3 py-3 text-neutral-700 dark:text-neutral-100 hover:bg-primary-500/10 hover:text-primary-500 dark:hover:text-primary-300 transition-colors duration-300 font-medium">Necklaces</Link>
              <Link to="/category/earrings" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl px-3 py-3 text-neutral-700 dark:text-neutral-100 hover:bg-primary-500/10 hover:text-primary-500 dark:hover:text-primary-300 transition-colors duration-300 font-medium">Earrings</Link>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl px-3 py-3 text-neutral-700 dark:text-neutral-100 hover:bg-primary-500/10 hover:text-primary-500 dark:hover:text-primary-300 transition-colors duration-300 font-medium">About</Link>
            </nav>
        </div>
      </header>

          {/* Cart Sidebar */}
      {isCartOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm animate-fade-in"
            onClick={toggleCart}
          />
          <div className="fixed right-0 top-0 h-full w-full max-w-sm glass-strong z-50 shadow-strong transform transition-transform duration-300 ease-in-out border-l border-white/30 translate-x-0 animate-slide-right">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-serif font-medium text-neutral-900">Shopping Cart</h2>
                <button
                  onClick={toggleCart}
                  className="p-2 text-neutral-700 hover:text-primary-500 transition-colors duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-neutral-700 mb-4">Your cart is empty</p>
                  <button
                    onClick={toggleCart}
                    className="btn-primary"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div>
                  <div className="space-y-4 mb-6">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 p-4 rounded bg-white/5 dark:bg-neutral-800">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-neutral-900">{item.name}</h3>
                          <p className="text-sm text-neutral-700">{item.price} DH</p>
                          <p className="text-sm text-neutral-700">Quantity: {item.quantity}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 text-neutral-700 hover:text-semantic-error transition-colors duration-300"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-neutral-300 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-medium text-neutral-900">Total</span>
                      <span className="text-lg font-medium text-neutral-900">
                        {getTotalPrice().toLocaleString()} DH
                      </span>
                    </div>
                    <button onClick={handleCheckout} className="block w-full btn-primary text-center">
                      Checkout
                    </button>
                    <Link to="/cart" onClick={toggleCart} className="block w-full btn-secondary text-center mt-3">
                      View Cart
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
