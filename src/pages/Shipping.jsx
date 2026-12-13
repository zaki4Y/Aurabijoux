import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Shipping = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury max-w-4xl">
        <div className="text-center mb-xxl">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>Shipping Information</h1>
          <p className="text-lg text-neutral-700 max-w-2xl mx-auto leading-relaxed">
            Fast, secure, and insured shipping for your precious jewelry
          </p>
        </div>

        <div className="space-y-8">
          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">Free Shipping</h2>
            <p className="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4">
              We offer free standard shipping on all orders over 500 DH. For orders under 500 DH, standard shipping is 15 DH.
            </p>
            <ul className="list-disc list-inside space-y-2 text-neutral-700">
              <li>Standard shipping: 5-7 business days</li>
              <li>Express shipping: 2-3 business days (25 DH)</li>
              <li>Overnight shipping: Next business day (50 DH)</li>
            </ul>
          </div>

          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">International Shipping</h2>
            <p className="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4">
              We ship internationally to over 50 countries. International shipping rates and delivery times vary by destination.
            </p>
            <p className="text-neutral-700 dark:text-neutral-100 leading-relaxed">
              All international orders are subject to customs fees and import duties, which are the responsibility of the customer.
            </p>
          </div>

          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">Secure Packaging</h2>
            <p className="text-neutral-700 dark:text-neutral-100 leading-relaxed">
              Every piece of jewelry is carefully packaged in our signature gift box, secured with protective padding, 
              and shipped in a discreet outer box. All shipments are fully insured for their full value.
            </p>
          </div>

          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">Order Tracking</h2>
            <p className="text-neutral-700 dark:text-neutral-100 leading-relaxed mb-4">
              Once your order ships, you'll receive a tracking number via email. You can track your package 
              in real-time through our shipping partners.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shipping;

