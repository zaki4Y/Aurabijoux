import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { createCheckoutSession } from '../services/checkout';

const Header = () => {
  const { getTotalItems, items: cartItems, removeFromCart, getTotalPrice } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const cartDrawerRef = useRef(null);
  const cartCloseRef = useRef(null);
  const cartTriggerRef = useRef(null);
  const cartOpenedPathRef = useRef(null);
  const searchTriggerRef = useRef(null);
  const menuTriggerRef = useRef(null);
  const searchWasOpenRef = useRef(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCartOpen(false);
    searchWasOpenRef.current = false;
    setShowSearch(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!showSearch && !isMobileMenuOpen) return undefined;
    const closeTransientUI = (event) => {
      if (event.key === 'Escape') {
        const focusTarget = showSearch
          ? searchTriggerRef.current
          : menuTriggerRef.current;
        setShowSearch(false);
        setIsMobileMenuOpen(false);
        requestAnimationFrame(() => focusTarget?.focus());
      }
    };
    document.addEventListener('keydown', closeTransientUI);
    return () => document.removeEventListener('keydown', closeTransientUI);
  }, [showSearch, isMobileMenuOpen]);

  useEffect(() => {
    if (showSearch) {
      searchWasOpenRef.current = true;
    } else if (searchWasOpenRef.current) {
      searchTriggerRef.current?.focus();
      searchWasOpenRef.current = false;
    }
  }, [showSearch]);

  useEffect(() => {
    if (!isCartOpen) {
      if (cartOpenedPathRef.current === location.pathname) {
        cartTriggerRef.current?.focus();
      }
      cartTriggerRef.current = null;
      cartOpenedPathRef.current = null;
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cartCloseRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !cartDrawerRef.current) return;
      const focusable = cartDrawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
      setShowSearch(false);
    }
  };

  const openCart = (event) => {
    cartTriggerRef.current = event.currentTarget;
    cartOpenedPathRef.current = location.pathname;
    setIsCartOpen(true);
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0 || isCheckingOut) return;

    setIsCheckingOut(true);
    try {
      window.location.href = await createCheckoutSession(cartItems);
    } catch (error) {
      console.error('Error:', error);
      showToast('We could not start checkout. Please try again.', 'error');
      setIsCheckingOut(false);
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
                <form role="search" aria-label="Search products" onSubmit={handleSearchSubmit} className="fixed inset-x-4 top-20 z-[60] sm:absolute sm:inset-x-auto sm:right-10 sm:top-full sm:mt-3 sm:w-64">
                  <input
                    type="text"
                    aria-label="Search products"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    autoFocus
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-lg animate-fade-in"
                  />
                </form>
              )}
              <button 
                ref={searchTriggerRef}
                onClick={(event) => {
                  searchTriggerRef.current = event.currentTarget;
                  setShowSearch((open) => !open);
                }}
                aria-label={showSearch ? 'Close search' : 'Open search'}
                aria-expanded={showSearch}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 text-neutral-700 transition-colors hover:bg-primary-500/10 hover:text-primary-500 dark:text-neutral-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
            {/* Cart */}
            <button type="button" onClick={openCart} aria-label={`Open cart${getTotalItems() > 0 ? `, ${getTotalItems()} items` : ''}`} aria-haspopup="dialog" className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 text-neutral-700 transition-colors hover:bg-primary-500/10 hover:text-primary-500 dark:text-neutral-100 dark:hover:text-primary-300">
              <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" /></svg>
              {getTotalItems() > 0 && <span aria-hidden="true" className="absolute -top-1 -right-1 bg-primary-500 text-neutral-100 text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center shadow-glow">{getTotalItems()}</span>}
            </button>
            {/* Mobile menu button */}
            <button ref={menuTriggerRef} type="button" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMobileMenuOpen} aria-controls="mobile-navigation" className="lg:hidden inline-flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 text-neutral-700 transition-colors hover:text-primary-500 dark:text-neutral-100 dark:hover:text-primary-300"><svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} /></svg></button>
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
          <button
            type="button"
            aria-label="Close shopping cart"
            className="fixed inset-0 z-40 cursor-default bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsCartOpen(false)}
          />
          <section ref={cartDrawerRef} role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" tabIndex={-1} className="fixed right-0 top-0 z-50 h-[100dvh] w-full max-w-sm overflow-y-auto border-l border-white/30 glass-strong shadow-strong animate-slide-right">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 id="cart-drawer-title" className="text-xl font-serif font-medium text-neutral-900 dark:text-neutral-100">Shopping Cart</h2>
                <button
                  ref={cartCloseRef}
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close shopping cart"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-neutral-700 transition-colors hover:text-primary-500 dark:text-neutral-100"
                >
                  <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-neutral-700 dark:text-neutral-200 mb-4">Your cart is empty</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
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
                          <h3 className="font-medium text-neutral-900 dark:text-neutral-100">{item.name}</h3>
                          <p className="text-sm text-neutral-700 dark:text-neutral-200">{item.price} DH</p>
                          <p className="text-sm text-neutral-700 dark:text-neutral-200">Quantity: {item.quantity}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-neutral-700 transition-colors hover:text-semantic-error dark:text-neutral-100"
                        >
                          <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-neutral-300 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-medium text-neutral-900 dark:text-neutral-100">Total</span>
                      <span className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
                        {getTotalPrice().toLocaleString()} DH
                      </span>
                    </div>
                    <button type="button" onClick={handleCheckout} disabled={isCheckingOut} aria-busy={isCheckingOut} className="block w-full btn-primary text-center disabled:cursor-wait disabled:opacity-60">
                      {isCheckingOut ? 'Preparing secure checkout…' : 'Checkout'}
                    </button>
                    <Link to="/cart" onClick={() => setIsCartOpen(false)} className="block w-full btn-secondary text-center mt-3">
                      View Cart
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default Header;
