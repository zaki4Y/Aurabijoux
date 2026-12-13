import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Care = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury max-w-4xl">
        <div className="text-center mb-xxl">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>Care Instructions</h1>
          <p className="text-lg text-neutral-700 max-w-2xl mx-auto leading-relaxed">
            Keep your jewelry looking beautiful for generations to come
          </p>
        </div>

        <div className="space-y-8">
          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">Daily Care</h2>
            <ul className="space-y-3 text-neutral-700">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Remove jewelry before showering, swimming, or exercising</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Apply perfumes, lotions, and cosmetics before putting on jewelry</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Store each piece separately in a soft cloth or jewelry box</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Clean with a soft, lint-free cloth after each wear</span>
              </li>
            </ul>
          </div>

          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">Cleaning</h2>
            <div className="space-y-4 text-neutral-700">
              <div>
                <h3 className="font-medium text-neutral-900 mb-2">Diamonds & Precious Stones</h3>
                <p className="leading-relaxed">
                  Soak in warm water with mild dish soap for 10-15 minutes. Gently brush with a soft toothbrush, 
                  rinse thoroughly, and pat dry with a soft cloth.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-neutral-900 mb-2">Pearls</h3>
                <p className="leading-relaxed">
                  Wipe gently with a damp, soft cloth. Never soak pearls in water or use harsh chemicals. 
                  Let them air dry completely before storing.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-neutral-900 mb-2">Gold & Platinum</h3>
                <p className="leading-relaxed">
                  Clean with a soft brush and mild soap solution. Rinse and dry thoroughly. For deeper cleaning, 
                  use a professional jewelry cleaning solution.
                </p>
              </div>
            </div>
          </div>

          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">What to Avoid</h2>
            <ul className="space-y-3 text-neutral-700">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-semantic-error mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Harsh chemicals, bleach, and chlorine</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-semantic-error mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Ultrasonic cleaners for delicate pieces</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-semantic-error mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Storing pieces together (they can scratch each other)</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-semantic-error mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Exposing to extreme temperatures</span>
              </li>
            </ul>
          </div>

          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-4">Professional Maintenance</h2>
            <p className="text-neutral-700 leading-relaxed">
              We recommend having your jewelry professionally cleaned and inspected annually. Our expert 
              jewelers can check settings, polish surfaces, and ensure your pieces remain in perfect condition.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Care;

