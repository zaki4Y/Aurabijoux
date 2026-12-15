import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useToast } from '../context/ToastContext';
import { createCheckoutSession } from '../services/checkout';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, getTotalItems, clearCart } = useCart();
  const [ref, , hasIntersected] = useIntersectionObserver();
  const { showToast } = useToast();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = async () => {
    if (items.length === 0 || isCheckingOut) return;

    setIsCheckingOut(true);
    try {
      window.location.href = await createCheckoutSession(items);
    } catch (error) {
      console.error('Error:', error);
      showToast('We could not start checkout. Your cart is still saved. Please try again.', 'error');
      setIsCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
        hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="container-luxury max-w-2xl text-center">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>Your Cart is Empty</h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-200 mb-8">
            Start adding items to your cart to see them here
          </p>
          <Link to="/shop" className="btn-primary inline-block">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury max-w-6xl">
        <div className="mb-xxl">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>Shopping Cart</h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-200" aria-live="polite">
            {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-xxl">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="card-glass p-6 flex flex-col sm:flex-row gap-6">
                <Link to={`/product/${item.id}`} className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                </Link>
                <div className="flex-grow">
                  <Link to={`/product/${item.id}`}>
                    <h3 className="text-xl font-serif font-medium text-neutral-900 dark:text-neutral-100 mb-2 hover:text-primary-500 transition-colors">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-4">
                    {item.price.toLocaleString()} DH
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="min-h-11 min-w-11 rounded-full border border-neutral-300 dark:border-neutral-600 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="w-12 text-center font-medium" aria-label={`Quantity: ${item.quantity}`} aria-live="polite" aria-atomic="true">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="min-h-11 min-w-11 rounded-full border border-neutral-300 dark:border-neutral-600 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="min-h-11 px-3 text-semantic-error hover:text-semantic-error/80 transition-colors text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-medium text-neutral-900 dark:text-neutral-100">
                    {(item.price * item.quantity).toLocaleString()} DH
                  </p>
                </div>
              </div>
            ))}
            <div className="flex justify-between items-center">
              <Link to="/shop" className="text-primary-500 hover:text-primary-700 transition-colors">
                ← Continue Shopping
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="min-h-11 px-3 text-semantic-error hover:text-semantic-error/80 transition-colors text-sm font-medium"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card-glass p-6 sm:p-8 dark:bg-neutral-800 dark:border-neutral-700 lg:sticky lg:top-24">
              <h2 className="text-2xl font-serif font-medium mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-neutral-700 dark:text-neutral-200">
                  <span>Subtotal</span>
                  <span>{getTotalPrice().toLocaleString()} DH</span>
                </div>
                <div className="flex justify-between text-neutral-700 dark:text-neutral-200">
                  <span>Shipping</span>
                  <span>{getTotalPrice() >= 500 ? 'Free' : '15.00 DH'}</span>
                </div>
                <div className="border-t border-neutral-300 pt-4">
                  <div className="flex justify-between text-xl font-medium text-neutral-900 dark:text-neutral-100">
                    <span>Total</span>
                    <span>{(getTotalPrice() + (getTotalPrice() >= 500 ? 0 : 15)).toLocaleString()} DH</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isCheckingOut}
                aria-busy={isCheckingOut}
                className="w-full btn-primary text-lg py-6 mb-4 disabled:cursor-wait disabled:opacity-60"
              >
                {isCheckingOut ? 'Preparing secure checkout…' : 'Proceed to Checkout'}
              </button>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 text-center">
                Free shipping on orders over 500 DH
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;

