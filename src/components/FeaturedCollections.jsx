import React from 'react';
import { Link } from 'react-router-dom';

const FeaturedCollections = () => {
  return (
    <section className="sm:p-8 ring-1 ring-white/10 bg-neutral-900/50 rounded-3xl mx-4 sm:mx-8 pt-6 pr-6 pb-6 pl-6 backdrop-blur mt-24">
      <div className="flex items-center gap-2 text-sm text-white/70">
        <span className="font-normal font-serif">Your Collection</span>
      </div>
      <div className="mt-2">
        <h2 className="text-[44px] sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] font-medium text-white tracking-tighter font-serif">
          The perfect set comes together.
        </h2>
        <p className="mt-1 text-sm sm:text-base text-white/70 font-normal font-sans">
          Every great look starts with one inspired piece.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
        {/* Discover */}
        <article className="sm:p-6 flex flex-col min-h-[420px] group transition-all duration-300 ring-white/15 ring-1 bg-white/5 bg-[url('https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80')] bg-cover rounded-2xl pt-5 pr-5 pb-5 pl-5 backdrop-blur grayscale justify-between relative overflow-hidden">
          <div className="absolute inset-0 transition-all duration-300 group-hover:blur-sm bg-[url('https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80')] bg-cover rounded-2xl grayscale opacity-50 z-0"></div>
          <div className="space-y-5 relative z-10">
            <div className="flex gap-3 items-center">
              <div>
                <h3 className="text-lg font-semibold text-white tracking-tight font-serif">01. Discover</h3>
                <p className="uppercase text-xs text-white/60 tracking-wider font-sans">Style Profile</p>
              </div>
            </div>
            <p className="text-sm text-white/80 font-sans">
              Tell us your vibe, preferred metals, and stones you love. Aura learns your essentials and statement pieces.
            </p>
            <div className="flex gap-2 items-center">
              <div className="flex -space-x-1">
                <div className="h-6 w-6 ring-2 ring-white/20 flex bg-white/20 rounded-full items-center justify-center text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-[12px] h-[12px]">
                    <path d="M12 6v6l4 2"></path>
                    <circle cx="12" cy="12" r="10"></circle>
                  </svg>
                </div>
              </div>
              <span className="text-xs text-white/60 font-sans">2-3 minutes</span>
            </div>
          </div>
          <div className="h-1.5 overflow-hidden relative z-10 bg-white/10 rounded-full mt-4">
            <div className="h-full bg-primary-500 rounded-full" style={{ width: '25%' }}></div>
          </div>
        </article>

        {/* Curate */}
        <article className="sm:p-6 flex flex-col min-h-[420px] ring-1 ring-white/15 group transition-all duration-300 bg-white/5 bg-[url('https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80')] bg-cover rounded-2xl pt-5 pr-5 pb-5 pl-5 backdrop-blur grayscale justify-between relative overflow-hidden">
          <div className="absolute inset-0 transition-all duration-300 group-hover:blur-sm bg-[url('https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80')] bg-cover rounded-2xl grayscale opacity-50 z-0"></div>
          <div className="space-y-5 relative z-10">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white font-serif tracking-tight">02. Curate</h3>
                <p className="text-xs text-white/60 font-sans uppercase tracking-wider">AI Edit</p>
              </div>
            </div>
            <p className="text-sm text-white/80 font-sans">
              Watch your personalized edit form—designs, gemstones, and settings that match your life.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1">
                <div className="h-6 w-6 rounded-full bg-white/20 ring-2 ring-white/20 flex items-center justify-center text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3">
                    <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"></path>
                    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
                    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
                    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
                    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
                  </svg>
                </div>
              </div>
              <span className="text-xs text-white/60 font-sans">Personalized suggestions</span>
            </div>
          </div>
          <div className="mt-4 h-1.5 bg-white/10 rounded-full overflow-hidden relative z-10">
            <div className="h-full bg-primary-500 rounded-full" style={{ width: '50%' }}></div>
          </div>
        </article>

        {/* Try */}
        <article className="sm:p-6 flex flex-col min-h-[420px] ring-1 ring-white/15 group transition-all duration-300 bg-white/5 bg-[url('https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80')] bg-cover rounded-2xl pt-5 pr-5 pb-5 pl-5 backdrop-blur grayscale justify-between relative overflow-hidden">
          <div className="absolute inset-0 transition-all duration-300 group-hover:blur-sm bg-[url('https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80')] bg-cover rounded-2xl grayscale opacity-50 z-0"></div>
          <div className="space-y-5 relative z-10">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white font-serif tracking-tight">03. Try</h3>
                <p className="text-xs text-white/60 font-sans uppercase tracking-wider">Virtual Try‑On</p>
              </div>
            </div>
            <p className="text-sm text-white/80 font-sans">
              Live size hints and virtual try-on help you style looks—on your terms, in your mirror.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/60">
                <div className="h-2 w-2 rounded-full bg-green-400"></div>
                <span className="text-xs font-sans">Live fit hints</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <div className="h-2 w-2 rounded-full bg-primary-400"></div>
                <span className="text-xs font-sans">Stack builder</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <div className="h-2 w-2 rounded-full bg-purple-400"></div>
                <span className="text-xs font-sans">Seamless checkout</span>
              </div>
            </div>
          </div>
          <div className="mt-4 h-1.5 bg-white/10 rounded-full overflow-hidden relative z-10">
            <div className="h-full bg-primary-500 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </article>

        {/* Refine */}
        <article className="sm:p-6 flex flex-col min-h-[420px] ring-1 ring-white/15 group transition-all duration-300 bg-white/5 bg-[url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80')] bg-cover rounded-2xl pt-5 pr-5 pb-5 pl-5 backdrop-blur grayscale justify-between relative overflow-hidden">
          <div className="absolute inset-0 transition-all duration-300 group-hover:blur-sm bg-[url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80')] bg-cover rounded-2xl grayscale opacity-50 z-0"></div>
          <div className="space-y-5 relative z-10">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white font-serif tracking-tight">04. Refine</h3>
                <p className="text-xs text-white/60 font-sans uppercase tracking-wider">Style Learning</p>
              </div>
            </div>
            <p className="text-sm text-white/80 font-sans">
              Save, rate, and note what worked. Aura fine‑tunes future edits for sharper precision.
            </p>
            <div className="inline-flex gap-2 bg-white/10 rounded-full pt-1.5 pr-3 pb-1.5 pl-3 backdrop-blur items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-white/70">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
              </svg>
              <span className="text-xs text-white/70 font-sans">Smart learning</span>
            </div>
          </div>
          <div className="mt-4 h-1.5 bg-white/10 rounded-full overflow-hidden relative z-10">
            <div className="h-full bg-primary-500 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </article>
      </div>

      <div className="mt-8 text-center">
        <Link to="/collections" className="inline-flex items-center gap-2 rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-white/90 transition font-sans">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path>
          </svg>
          Build your collection
        </Link>
        <p className="mt-2 text-xs text-white/60 font-sans">Create a personalized collection in under 60 seconds</p>
      </div>
    </section>
  );
};

export default FeaturedCollections;