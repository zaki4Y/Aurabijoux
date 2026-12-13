import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Returns = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury max-w-4xl">
        <div className="text-center mb-xxl">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>Returns & Exchanges</h1>
          <p className="text-lg text-neutral-700 max-w-2xl mx-auto leading-relaxed">
            We want you to be completely satisfied with your purchase
          </p>
        </div>

        <div className="space-y-8">
          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">30-Day Return Policy</h2>
            <p className="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4">
              You have 30 days from the date of delivery to return or exchange any item. Items must be 
              in their original condition, unworn, and with all original packaging and certificates.
            </p>
          </div>

          <div className="card-glass p-8">
            <h2 className="text-2xl font-serif font-medium mb-4">How to Return</h2>
            <ol className="list-decimal list-inside space-y-3 text-neutral-700">
              <li>Contact our customer service team to initiate a return</li>
              <li>We'll provide you with a prepaid return shipping label</li>
              <li>Package the item securely in its original packaging</li>
              <li>Ship the item back to us using the provided label</li>
              <li>Once received, we'll process your refund within 5-7 business days</li>
            </ol>
          </div>

          <div className="card-glass p-8">
            <h2 className="text-2xl font-serif font-medium mb-4">Exchanges</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              We're happy to exchange items for a different size or style. Exchanges are subject to 
              availability and price differences.
            </p>
          </div>

          <div className="card-glass p-8">
            <h2 className="text-2xl font-serif font-medium mb-4">Refunds</h2>
            <p className="text-neutral-700 leading-relaxed">
              Refunds will be issued to the original payment method. Processing typically takes 5-7 
              business days after we receive your returned item.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Returns;

