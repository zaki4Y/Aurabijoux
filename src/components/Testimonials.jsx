import React, { useRef } from 'react';

const Testimonials = () => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 420; // Width of one card
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="z-10 sm:p-8 animate-fade-in-up bg-neutral-900 w-full max-w-7xl border-primary-900/30 border rounded-3xl mt-24 mx-auto pt-6 pr-6 pb-6 pl-6 relative shadow-2xl">
      <div className="flex gap-6 sm:px-0 pr-1 pl-1 items-center">
        <h2 className="text-[44px] sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] text-white font-serif tracking-tighter">
          Testimonials.
        </h2>
        <span aria-hidden="true" role="separator" aria-orientation="vertical" className="w-px bg-primary-900/30 h-10"></span>
        <p className="sm:text-base text-sm text-neutral-400 mt-1 font-sans tracking-tight">
          Real stories from our community. Discover the elegance of Aura.
        </p>
      </div>
      <div className="h-px bg-primary-900/30 mt-4"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 sm:mt-8 mt-6 items-center">
        <div className="lg:col-span-12 relative">
          <div className="relative overflow-hidden h-[420px] rounded-3xl mt-6">
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-neutral-900 to-transparent z-10"></div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-neutral-900 to-transparent z-10"></div>

            <div
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto scroll-smooth pr-6 pl-6 absolute top-0 right-0 bottom-0 left-0 items-center no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <article className="min-w-[420px] sm:min-w-[520px] max-w-[640px] bg-neutral-800 border border-primary-900/40 rounded-[24px] p-8 text-neutral-100 hover:-translate-y-1 transition-transform duration-300 backdrop-blur-sm snap-center -rotate-1 shadow-2xl">
                <p className="text-lg sm:text-xl md:text-2xl text-neutral-100 font-serif tracking-tight italic">
                  "The craftsmanship is simply breathtaking. My engagement ring is everything I dreamed of and more. The attention to detail is unmatched."
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-500 font-serif font-bold">
                    S
                  </div>
                  <div>
                    <div className="text-sm font-sans tracking-tight text-primary-100">
                      Sarah Chen
                    </div>
                    <div className="text-xs text-neutral-400 font-sans tracking-tight">
                      New York, NY
                    </div>
                  </div>
                </div>
              </article>

              <article className="min-w-[420px] sm:min-w-[520px] max-w-[640px] bg-neutral-800 border border-primary-900/40 rounded-[24px] p-8 text-neutral-100 hover:-translate-y-1 transition-transform duration-300 backdrop-blur-sm snap-center rotate-1 shadow-2xl">
                <p className="text-lg sm:text-xl md:text-2xl text-neutral-100 font-serif tracking-tight italic">
                  "I've purchased several pieces from Aura, and each one is a masterpiece. The quality of the gold and gemstones is exceptional."
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-500 font-serif font-bold">
                    M
                  </div>
                  <div>
                    <div className="text-sm font-sans tracking-tight text-primary-100">
                      Marcus Rodriguez
                    </div>
                    <div className="text-xs text-neutral-400 font-sans tracking-tight">
                      Los Angeles, CA
                    </div>
                  </div>
                </div>
              </article>

              <article className="min-w-[420px] sm:min-w-[520px] max-w-[640px] bg-neutral-800 border border-primary-900/40 rounded-[24px] p-8 text-neutral-100 hover:-translate-y-1 transition-transform duration-300 backdrop-blur-sm snap-center -rotate-2 shadow-2xl">
                <p className="text-lg sm:text-xl md:text-2xl text-neutral-100 font-serif tracking-tight italic">
                  "The customer service was as exquisite as the jewelry. They helped me choose the perfect anniversary gift. My wife was in tears."
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-500 font-serif font-bold">
                    E
                  </div>
                  <div>
                    <div className="text-sm font-sans tracking-tight text-primary-100">
                      Emma Thompson
                    </div>
                    <div className="text-xs text-neutral-400 font-sans tracking-tight">
                      London, UK
                    </div>
                  </div>
                </div>
              </article>

              <article className="min-w-[420px] sm:min-w-[520px] max-w-[640px] bg-neutral-800 border border-primary-900/40 rounded-[24px] p-8 text-neutral-100 hover:-translate-y-1 transition-transform duration-300 backdrop-blur-sm snap-center rotate-2 shadow-2xl">
                <p className="text-lg sm:text-xl md:text-2xl text-neutral-100 font-serif tracking-tight italic">
                  "Ethically sourced and beautifully designed. It feels good to wear jewelry that aligns with my values without compromising on style."
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-500 font-serif font-bold">
                    A
                  </div>
                  <div>
                    <div className="text-sm font-sans tracking-tight text-primary-100">
                      Alex Morgan
                    </div>
                    <div className="text-xs text-neutral-400 font-sans tracking-tight">
                      Sydney, AU
                    </div>
                  </div>
                </div>
              </article>

              <article className="min-w-[420px] sm:min-w-[520px] max-w-[640px] bg-neutral-800 border border-primary-900/40 rounded-[24px] p-8 text-neutral-100 hover:-translate-y-1 transition-transform duration-300 backdrop-blur-sm snap-center -rotate-1 shadow-2xl">
                <p className="text-lg sm:text-xl md:text-2xl text-neutral-100 font-serif tracking-tight italic">
                  "The necklace I bought is stunning. It catches the light beautifully and I get compliments every time I wear it. Truly timeless."
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-500 font-serif font-bold">
                    P
                  </div>
                  <div>
                    <div className="text-sm font-sans tracking-tight text-primary-100">
                      Priya Patel
                    </div>
                    <div className="text-xs text-neutral-400 font-sans tracking-tight">
                      Toronto, CA
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
              <button 
                onClick={() => scroll('left')}
                aria-label="Previous" 
                className="hover:bg-primary-900/40 transition-colors inline-flex text-neutral-100 bg-neutral-900/40 w-10 h-10 border-primary-900/40 border rounded-full items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="m12 19-7-7 7-7"></path>
                  <path d="M19 12H5"></path>
                </svg>
              </button>
              <button 
                onClick={() => scroll('right')}
                aria-label="Next" 
                className="w-10 h-10 rounded-full text-neutral-900 bg-primary-500 hover:bg-primary-400 transition-colors inline-flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;