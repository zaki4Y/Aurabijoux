import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const About = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury">
        <div className="text-center mb-xxl">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>About Aura</h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-100 max-w-2xl mx-auto leading-relaxed">
            Crafting timeless jewelry pieces that celebrate life's most precious moments
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xxl items-center mb-xxxl">
          <div>
            <h2 className="text-section-gradient mb-6">Our Craftsmanship</h2>
            <div className="space-y-6 text-lg text-neutral-700 dark:text-neutral-100 leading-relaxed">
              <p>
                At Aura, we believe that every piece of jewelry should tell a story. For over three decades, 
                our master artisans have been creating exceptional pieces that capture the essence of timeless 
                elegance and modern sophistication.
              </p>
              <p>
                Each design begins with a vision of beauty and purpose. Our craftsmen work with the finest 
                materials – from ethically sourced precious metals to carefully selected gemstones – ensuring 
                that every piece meets our exacting standards of quality.
              </p>
              <p>
                We source our materials responsibly, working directly with trusted suppliers who share our 
                commitment to ethical practices. Every diamond is conflict-free, every pearl is pristine, 
                and every piece is created with respect for both the environment and the communities that 
                bring these treasures to life.
              </p>
            </div>
          </div>
          
          <div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?w=600&h=800&fit=crop&crop=center"
                alt="Master craftsman working on jewelry"
                className="w-full rounded-lg shadow-layered"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-xxxl">
          <div className="text-center mb-xxl">
            <h3 className="text-3xl font-serif font-medium text-neutral-900 dark:text-primary-100 mb-4">Our Values</h3>
            <p className="text-lg text-neutral-700 dark:text-neutral-100 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div className="text-center p-6 card-glass dark:bg-neutral-800 dark:border-neutral-700">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-serif font-medium text-neutral-900 dark:text-primary-100 mb-4">Exceptional Quality</h4>
              <p className="text-neutral-700 dark:text-neutral-100 leading-relaxed">
                We never compromise on quality. Every piece undergoes rigorous inspection to ensure it meets our exacting standards.
              </p>
            </div>
            
            <div className="text-center p-6 card-glass">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-serif font-medium text-neutral-900 mb-4">Ethical Sourcing</h4>
              <p className="text-neutral-700 leading-relaxed">
                We're committed to responsible sourcing, ensuring our materials come from ethical and sustainable sources.
              </p>
            </div>
            
            <div className="text-center p-6 card-glass">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-serif font-medium text-neutral-900 mb-4">Lifetime Service</h4>
              <p className="text-neutral-700 leading-relaxed">
                Our relationship doesn't end at purchase. We provide lifetime care, maintenance, and repair services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

