import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="mt-6">
      <div className="relative overflow-hidden ring-1 ring-black/10 bg-neutral-900 rounded-3xl">
        {/* Background image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop&crop=center" 
            alt="Luxury jewelry workspace" 
            className="h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/40 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 sm:p-8 md:p-12 lg:p-16 pt-5 pr-5 pb-5 pl-5">
          {/* Floating mini-nav and newsletter on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h1 className="text-white tracking-tight text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05]">
                Timeless Elegance, <br />
                <span className="text-primary-500">Reimagined</span>
              </h1>
              <p className="mt-5 text-neutral-200 text-base sm:text-lg max-w-xl">
                Discover Aura — a collection designed for moments of grace, beauty, and enduring style. 
                Jewelry that speaks to your soul and celebrates your unique journey.
              </p>

              {/* Feature points */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-white/10 backdrop-blur ring-1 ring-white/15 flex items-center justify-center text-primary-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Exquisite Design</p>
                    <p className="text-neutral-300 text-xs">Crafted for perfection</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-white/10 backdrop-blur ring-1 ring-white/15 flex items-center justify-center text-primary-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                      <circle cx="12" cy="12" r="10"></circle>
                      <circle cx="12" cy="12" r="6"></circle>
                      <circle cx="12" cy="12" r="2"></circle>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Ethically Sourced</p>
                    <p className="text-neutral-300 text-xs">Conflict-free materials</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-white/10 backdrop-blur ring-1 ring-white/15 flex items-center justify-center text-primary-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Lifetime Warranty</p>
                    <p className="text-neutral-300 text-xs">Quality guaranteed</p>
                  </div>
                </div>
              </div>

              {/* CTA row */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                <Link to="/shop" className="inline-flex items-center justify-center rounded-xl bg-primary-500 text-neutral-100 px-5 py-3 text-sm font-medium shadow-md hover:bg-primary-600 transition-colors">
                  Shop Collection
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 ml-2">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </Link>
                <Link to="/about" className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors px-4 py-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 16v-4"></path>
                    <path d="M12 8h.01"></path>
                  </svg>
                  Our Story
                </Link>
              </div>
            </div>

            {/* Newsletter card (floating on the right) */}
            <div className="lg:col-span-5">
              <div className="lg:ml-auto w-full max-w-md lg:max-w-sm rounded-2xl bg-white/10 backdrop-blur-md ring-1 ring-white/10 shadow-lg p-4 sm:p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white font-medium tracking-tight">Join the Aura List</p>
                    <p className="text-neutral-300 text-xs mt-0.5">Exclusive offers. No noise.</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[11px] text-neutral-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                      <path d="m9 12 2 2 4-4"></path>
                    </svg>
                    Privacy-first
                  </span>
                </div>
                <form className="mt-3" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2">
                        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                      </svg>
                      <input type="email" placeholder="you@domain.com" className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl ring-1 ring-white/20 focus:ring-2 focus:ring-primary-500 outline-none bg-white/5 text-white placeholder:text-neutral-400 transition-all" />
                    </div>
                    <button type="submit" className="rounded-xl bg-primary-500 text-neutral-100 px-4 py-2.5 text-sm font-medium hover:bg-primary-600 transition-colors">
                      Subscribe
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom overlays */}
          <div className="mt-8 sm:mt-12 flex items-end justify-between">
            {/* Video teaser */}
            <button className="group inline-flex items-center gap-3">
              <div className="relative w-40 sm:w-48 aspect-[16/10] rounded-xl overflow-hidden ring-2 ring-primary-500/70 shadow-lg">
                <img src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80" alt="Collection teaser" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-10 w-10 rounded-full bg-white/90 text-neutral-900 flex items-center justify-center group-hover:scale-105 transition-transform shadow-glow">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 translate-x-0.5">
                      <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-white/90 text-sm font-medium group-hover:text-primary-400 transition-colors">View the Collection</span>
                <span className="text-neutral-300 text-xs">Explore the details</span>
              </div>
            </button>

            {/* Inline stock badge + CTA */}
            <div className="hidden md:flex items-center gap-3">
              <div className="text-xs text-neutral-300">
                New Arrivals • Ready to Ship
              </div>
              <Link to="/shop" className="inline-flex items-center justify-center rounded-xl bg-primary-500 text-neutral-100 px-4 py-2.5 text-sm font-medium shadow-md hover:bg-primary-600 transition-colors">
                Order now
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 ml-2">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;