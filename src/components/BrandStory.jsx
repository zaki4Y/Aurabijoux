import React from 'react';
import { Link } from 'react-router-dom';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const BrandStory = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="about" ref={ref} className="py-xxxl relative overflow-hidden bg-neutral-50 dark:bg-neutral-900 transition-colors duration-1000">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-200/20 rounded-full blur-[100px] dark:bg-primary-900/10" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-300/20 rounded-full blur-[100px] dark:bg-primary-800/10" />
      </div>

      <div className="container-luxury relative z-10">
        {/* Main Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xxl items-center mb-32">
          {/* Text Content */}
          <div className={`lg:col-span-6 order-2 lg:order-1 transition-all duration-1000 ease-out ${
            hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}>
            <div className="relative">
              <span className="block text-primary-600 dark:text-primary-400 font-serif italic text-xl mb-4 tracking-wider">
                Since 1990
              </span>
              <h2 className="text-5xl md:text-6xl font-serif font-medium mb-8 leading-tight">
                Crafting <span className="text-section-gradient italic">Timeless</span><br />
                Elegance
              </h2>
              <div className="space-y-6 text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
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
              </div>
              
              <div className="mt-10 flex items-center gap-8">
                <Link to="/about" className="btn-primary">
                  Discover Our Story
                </Link>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-neutral-900 bg-neutral-200 overflow-hidden">
                        <img 
                          src={`https://images.unsplash.com/photo-${i === 1 ? '1535713875002-d1d0cf377fde' : i === 2 ? '1586104139836-731c14e53a48' : '1481207860143-9943d9637047'}?w=100&h=100&fit=crop`}
                          alt="Artisan"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Master Artisans
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Image Composition */}
          <div className={`lg:col-span-6 order-1 lg:order-2 relative transition-all duration-1000 delay-200 ease-out ${
            hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <div className="relative z-10">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-w-md mx-auto lg:ml-auto">
                <img
                  src="https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?w=800&h=1000&fit=crop&crop=center"
                  alt="Master craftsman working on jewelry"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-8 left-8 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md p-4 rounded-lg shadow-lg border border-white/20 max-w-[200px]">
                  <p className="font-serif text-2xl text-primary-600 dark:text-primary-400 mb-1">30+</p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 uppercase tracking-wider">Years of Excellence</p>
                </div>
              </div>
              
              {/* Decorative Frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-primary-200 dark:border-primary-800 rounded-2xl -z-10 hidden lg:block" />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className={`transition-all duration-1000 delay-400 ease-out ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-serif font-medium text-neutral-900 dark:text-neutral-100 mb-4">
              Our Core Values
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Exceptional Quality",
                desc: "We never compromise on quality. Every piece undergoes rigorous inspection to ensure it meets our exacting standards.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                )
              },
              {
                title: "Ethical Sourcing",
                desc: "We're committed to responsible sourcing, ensuring our materials come from ethical and sustainable sources.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                )
              },
              {
                title: "Lifetime Service",
                desc: "Our relationship doesn't end at purchase. We provide lifetime care, maintenance, and repair services.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                )
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="group p-8 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-300 to-primary-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                <div className="w-14 h-14 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50 transition-colors duration-300">
                  <svg className="w-7 h-7 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                
                <h4 className="text-xl font-serif font-medium text-neutral-900 dark:text-neutral-100 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {item.title}
                </h4>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;