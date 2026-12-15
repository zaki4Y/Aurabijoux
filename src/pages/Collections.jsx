import React from 'react';
import { Link } from 'react-router-dom';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const RevealSection = ({ children, className = '', delay = 0 }) => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver({ threshold: 0.1 });
  
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${className} ${
        hasIntersected 
          ? 'opacity-100 translate-y-0 blur-0' 
          : 'opacity-0 translate-y-8 blur-sm'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Collections = () => {
  return (
    <div className="w-full pb-20 bg-neutral-900 text-white font-sans selection:bg-primary-500 selection:text-white">
      {/* Hero Section */}
      <section className="px-4 md:px-8 mb-24 md:mb-40 pt-12">
        <RevealSection>
          <h1 className="text-6xl md:text-8xl lg:text-9xl text-center text-white mb-8 md:mb-12 tracking-tight font-serif font-normal">
            Our Collections
          </h1>
        </RevealSection>

        <RevealSection delay={100} className="w-full h-[50vh] md:h-[80vh] relative overflow-hidden group rounded-3xl">
          <img 
            src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?q=80&w=2400&auto=format&fit=crop" 
            alt="Luxury Jewelry Collection" 
            className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-[2s] ease-out"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-1000"></div>
        </RevealSection>

        <RevealSection delay={200} className="flex flex-col md:flex-row justify-between items-start mt-8 border-t border-neutral-800 pt-6">
          <h2 className="text-3xl md:text-4xl tracking-tight font-medium mb-6 md:mb-0 font-serif text-primary-100">
            Aura Evolved
          </h2>
          
          <div className="max-w-md text-neutral-400 text-sm md:text-base leading-relaxed space-y-6">
            <p>
              Aura Bijo represents the pinnacle of jewelry design, combining excellence in craftsmanship, 
              ethically sourced materials, and timeless elegance. Each piece is a testament to beauty and grace.
            </p>
            <Link 
              to="/shop" 
              className="border border-neutral-700 px-6 py-3 text-xs uppercase tracking-wider hover:bg-white hover:text-black hover:border-white transition-all duration-300 flex items-center gap-2 rounded-full"
            >
              Shop All <span className="text-lg">→</span>
            </Link>
          </div>
        </RevealSection>
      </section>

      {/* Timeless Classics (was Wardrobe) */}
      <section className="px-4 md:px-8 mb-32 md:mb-48 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
        <div className="md:col-span-5 relative">
          <RevealSection>
            <h2 className="text-4xl md:text-6xl tracking-tight mb-6 font-medium font-serif text-primary-100">Timeless Classics</h2>
            <p className="text-neutral-400 text-base md:text-lg leading-relaxed mb-12 max-w-sm">
              Elegant necklaces, contemporary bracelets. Innovation meets tradition in Aura's classic collection, 
              where each piece is designed to add refinement, style, and enduring beauty to your everyday life.
            </p>
            
            <div className="relative mt-16 inline-block">
              <Link 
                to="/collection/1" 
                className="group inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full border border-neutral-600 hover:border-primary-500 hover:bg-primary-500 hover:text-neutral-900 transition-all duration-500"
              >
                <span className="text-center text-xs md:text-sm uppercase tracking-widest font-medium leading-tight group-hover:scale-110 transition-transform">View<br/>More</span>
              </Link>
              
              {/* Decorative Star */}
              <div className="absolute -right-4 -bottom-12 text-primary-500/20 mix-blend-screen animate-pulse-slow">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
            </div>
          </RevealSection>
        </div>
        
        <div className="md:col-span-7 w-full aspect-[4/3] md:aspect-auto md:h-[600px] overflow-hidden rounded-3xl group">
          <RevealSection delay={100} className="h-full w-full">
            <img 
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&q=80" 
              alt="Timeless Classics Collection" 
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[1.5s]"
            />
          </RevealSection>
        </div>
      </section>

      {/* Modern Elegance (was Kitchens - Reversed) */}
      <section className="px-4 md:px-8 mb-32 md:mb-48 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
        {/* Mobile: Text first, Desktop: Image first */}
        <div className="order-2 md:order-1 md:col-span-7 w-full aspect-[4/3] md:aspect-auto md:h-[600px] overflow-hidden rounded-3xl group">
          <RevealSection className="h-full w-full">
            <img 
              src="https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=1600&q=80" 
              alt="Modern Elegance Collection" 
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[1.5s]"
            />
          </RevealSection>
        </div>

        <div className="order-1 md:order-2 md:col-span-5 relative pl-0 md:pl-12">
          <RevealSection delay={100}>
            <h2 className="text-4xl md:text-6xl tracking-tight mb-6 font-medium font-serif text-primary-100">Modern Elegance</h2>
            <p className="text-neutral-400 text-base md:text-lg leading-relaxed mb-12">
              Contemporary pieces for today's sophisticated woman. A venture into bold designs and unique settings 
              that allow you to express your individuality with confidence and grace.
            </p>
            
            <div className="flex justify-end md:justify-start mt-8">
              <Link 
                to="/collection/2" 
                className="group inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full border border-neutral-600 hover:border-primary-500 hover:bg-primary-500 hover:text-neutral-900 transition-all duration-500"
              >
                <span className="text-center text-xs md:text-sm uppercase tracking-widest font-medium leading-tight group-hover:scale-110 transition-transform">View<br/>More</span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Precious Stones (was Outdoor) */}
      <section className="px-4 md:px-8 mb-32 md:mb-48 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end">
        <div className="md:col-span-4 relative">
          <RevealSection>
            <h2 className="text-4xl md:text-5xl tracking-tight mb-6 font-medium leading-tight font-serif text-primary-100">Precious<br/>Stones</h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-12">
              With the aim of promoting "Nature's Art" globally, we curate rare and beautiful gemstones 
              in stunning settings that capture the light and the imagination.
            </p>
            {/* Decorative Star */}
            <div className="absolute -right-12 top-1/2 text-primary-500/20 mix-blend-screen hidden md:block animate-pulse-slow">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </div>
          </RevealSection>
        </div>

        <div className="md:col-span-8 w-full aspect-video overflow-hidden rounded-3xl group">
          <RevealSection delay={100} className="h-full w-full">
            <img 
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1600&q=80" 
              alt="Precious Stones Collection" 
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[1.5s]"
            />
          </RevealSection>
        </div>
      </section>

      {/* The Atelier (was Bathroom) */}
      <section className="px-4 md:px-8 mb-32 md:mb-48 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
        <div className="md:col-span-4 relative">
          <RevealSection>
            <h2 className="text-4xl md:text-6xl tracking-tight mb-6 font-medium font-serif text-primary-100">The Atelier</h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-12">
              Where master craftsmanship meets bespoke design. Our atelier is dedicated to creating 
              one-of-a-kind pieces that tell your personal story through gold and diamonds.
            </p>
            
            <div className="relative mt-16 inline-block">
              <Link 
                to="/about" 
                className="group inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full border border-neutral-600 hover:border-primary-500 hover:bg-primary-500 hover:text-neutral-900 transition-all duration-500"
              >
                <span className="text-center text-xs md:text-sm uppercase tracking-widest font-medium leading-tight group-hover:scale-110 transition-transform">View<br/>More</span>
              </Link>
              {/* Decorative Star */}
              <div className="absolute -left-12 bottom-0 text-primary-500/20 mix-blend-screen animate-pulse-slow">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
            </div>
          </RevealSection>
        </div>
        
        <div className="md:col-span-8 w-full aspect-[16/9] overflow-hidden rounded-3xl group">
          <RevealSection delay={100} className="h-full w-full">
            <img 
              src="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?q=80&w=2000&auto=format&fit=crop" 
              alt="The Atelier - Jewelry Craftsmanship" 
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[1.5s]"
            />
          </RevealSection>
        </div>
      </section>
    </div>
  );
};

export default Collections;
