import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const SizeGuide = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  const ringSizes = [
    { us: '4', uk: 'H', mm: '14.9', inches: '0.586' },
    { us: '5', uk: 'J', mm: '15.7', inches: '0.618' },
    { us: '6', uk: 'L', mm: '16.5', inches: '0.650' },
    { us: '7', uk: 'N', mm: '17.3', inches: '0.681' },
    { us: '8', uk: 'P', mm: '18.1', inches: '0.713' },
    { us: '9', uk: 'R', mm: '18.9', inches: '0.744' },
    { us: '10', uk: 'T', mm: '19.8', inches: '0.779' },
  ];

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury max-w-4xl">
        <div className="text-center mb-xxl">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>Size Guide</h1>
          <p className="text-lg text-neutral-700 max-w-2xl mx-auto leading-relaxed">
            Find your perfect fit with our comprehensive sizing guide
          </p>
        </div>

        <div className="space-y-8">
          <div className="card-glass p-8 dark:bg-neutral-800 dark:border-neutral-700">
            <h2 className="text-2xl font-serif font-medium mb-6">Ring Sizing</h2>
            <div className="overflow-x-auto">
              <table className="w-full dark:text-neutral-100">
                <thead>
                  <tr className="border-b border-neutral-300">
                    <th className="text-left py-3 px-4 font-medium text-neutral-900">US Size</th>
                    <th className="text-left py-3 px-4 font-medium text-neutral-900">UK Size</th>
                    <th className="text-left py-3 px-4 font-medium text-neutral-900">Diameter (mm)</th>
                    <th className="text-left py-3 px-4 font-medium text-neutral-900">Circumference (inches)</th>
                  </tr>
                </thead>
                <tbody>
                  {ringSizes.map((size, index) => (
                    <tr key={index} className="border-b border-neutral-200">
                      <td className="py-3 px-4 text-neutral-700">{size.us}</td>
                      <td className="py-3 px-4 text-neutral-700">{size.uk}</td>
                      <td className="py-3 px-4 text-neutral-700">{size.mm}</td>
                      <td className="py-3 px-4 text-neutral-700">{size.inches}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-4 bg-primary-100 rounded-lg">
              <p className="text-neutral-900 font-medium mb-2">How to Measure:</p>
              <p className="text-neutral-700 text-sm">
                Measure the inside diameter of a ring that fits you well, or wrap a piece of string around 
                your finger and measure its length. Compare your measurement to our size chart above.
              </p>
            </div>
          </div>

          <div className="card-glass p-8">
            <h2 className="text-2xl font-serif font-medium mb-4">Necklace Lengths</h2>
            <ul className="space-y-3 text-neutral-700">
              <li><strong>Choker (14-16 inches):</strong> Sits close to the neck</li>
              <li><strong>Princess (17-19 inches):</strong> Classic length, sits at the collarbone</li>
              <li><strong>Matinee (20-24 inches):</strong> Falls just below the collarbone</li>
              <li><strong>Opera (28-34 inches):</strong> Can be worn long or doubled</li>
              <li><strong>Rope (35+ inches):</strong> Can be worn long or wrapped multiple times</li>
            </ul>
          </div>

          <div className="card-glass p-8">
            <h2 className="text-2xl font-serif font-medium mb-4">Bracelet Sizing</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Measure your wrist with a flexible measuring tape. Add 0.5 to 1 inch for a comfortable fit, 
              or 1.5 to 2 inches for a looser fit.
            </p>
            <ul className="space-y-2 text-neutral-700">
              <li><strong>Small:</strong> 6-6.5 inches</li>
              <li><strong>Medium:</strong> 7-7.5 inches</li>
              <li><strong>Large:</strong> 8-8.5 inches</li>
            </ul>
          </div>

          <div className="card-glass p-8">
            <h2 className="text-2xl font-serif font-medium mb-4">Need Help?</h2>
            <p className="text-neutral-700 leading-relaxed">
              If you're unsure about your size, our customer service team is here to help. Contact us 
              and we'll assist you in finding the perfect fit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SizeGuide;

