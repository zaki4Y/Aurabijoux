import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { createCheckoutSession } from '../services/checkout';

const Checkout = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { showToast } = useToast();
  const [ref, , hasIntersected] = useIntersectionObserver();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const subtotal = getTotalPrice();
  const shipping = subtotal >= 500 ? 0 : 15;

  const handleCheckout = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const checkoutUrl = await createCheckoutSession(items);
      clearCart();
      window.location.href = checkoutUrl;
    } catch (error) {
      showToast(error.message || 'Could not start secure checkout. Please try again.', 'error');
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="py-xxxl">
        <div className="container-luxury max-w-2xl text-center">
          <h1 className="text-section-gradient mb-6">Your Cart is Empty</h1>
          <p className="text-lg text-neutral-700 mb-8">Add items to your cart before checkout</p>
          <Link to="/shop" className="btn-primary">Continue Shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className={`py-xxxl transition-all duration-1000 ${
        hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container-luxury max-w-6xl">
        <div className="mb-xxl">
          <h1 className="text-section-gradient mb-6">Checkout</h1>
          <p className="max-w-2xl text-neutral-700 dark:text-neutral-100">
            Payment and delivery details are collected securely on Stripe. Aura never asks for or stores your card details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-xxl">
          <div className="lg:col-span-2">
            <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
              <h2 className="text-2xl font-serif font-medium mb-4">Secure payment</h2>
              <p className="text-neutral-700 dark:text-neutral-200 leading-relaxed">
                Continue to Stripe to enter your payment method, email, and delivery address.
              </p>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="mt-8 w-full btn-primary text-lg py-6 disabled:opacity-60 disabled:cursor-wait"
              >
                {isSubmitting ? 'Preparing secure checkout…' : 'Continue to secure payment'}
              </button>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="card-glass p-6 sm:p-8 lg:sticky lg:top-24 dark:bg-neutral-800 dark:border-neutral-700">
              <h2 className="text-2xl font-serif font-medium mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4 text-sm">
                    <span className="text-neutral-700 dark:text-neutral-200">{item.name} × {item.quantity}</span>
                    <span className="text-neutral-700 dark:text-neutral-200">{(item.price * item.quantity).toLocaleString()} DH</span>
                  </div>
                ))}
                <div className="border-t border-neutral-300 pt-4">
                  <div className="flex justify-between text-neutral-700 dark:text-neutral-200 mb-2">
                    <span>Subtotal</span><span>{subtotal.toLocaleString()} DH</span>
                  </div>
                  <div className="flex justify-between text-neutral-700 dark:text-neutral-200 mb-2">
                    <span>Shipping</span><span>{shipping ? `${shipping.toFixed(2)} DH` : 'Free'}</span>
                  </div>
                  <div className="flex justify-between text-xl font-medium text-neutral-900 dark:text-neutral-100 pt-4 border-t border-neutral-300">
                    <span>Total</span><span>{(subtotal + shipping).toLocaleString()} DH</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
