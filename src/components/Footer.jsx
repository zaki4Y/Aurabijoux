import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="z-10 border-neutral-800 border-t mt-20 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative overflow-hidden ring-1 ring-white/10 bg-neutral-900/60 rounded-3xl backdrop-blur">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10"></div>

          <div className="relative sm:px-10 lg:px-14 lg:py-16 pt-12 pr-6 pb-12 pl-6">
            {/* Top */}
            <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
              <div className="max-w-md">
                <Link to="/" className="inline-flex items-center">
                  <span className="text-3xl font-serif font-medium text-primary-100 tracking-tight">Aura</span>
                </Link>
                <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                  Crafting timeless jewelry pieces that celebrate life's most precious moments. 
                  Where exceptional craftsmanship meets enduring beauty.
                </p>

                <form className="mt-6 flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex-1">
                    <label htmlFor="footer-email" className="sr-only">Email</label>
                    <input 
                      id="footer-email" 
                      type="email" 
                      required 
                      placeholder="Your email" 
                      className="w-full rounded-full bg-white/5 text-neutral-100 placeholder-neutral-400 px-4 py-3 text-sm ring-1 ring-white/10 focus:ring-2 focus:ring-primary-500/30 outline-none transition-all duration-300"
                    />
                  </div>
                  <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-primary-500 text-neutral-100 px-4 py-3 text-sm ring-1 ring-primary-500/30 hover:bg-primary-600 transition font-medium">
                    Subscribe
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path>
                      <path d="m21.854 2.147-10.94 10.939"></path>
                    </svg>
                  </button>
                </form>
                <p className="mt-2 text-xs text-neutral-500">
                  Monthly updates. No spam.
                </p>
              </div>

              {/* Links */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 w-full lg:w-auto">
                <div>
                  <p className="text-sm font-medium text-neutral-200 tracking-tight">
                    Shop
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-400">
                    <li>
                      <Link to="/category/rings" className="hover:text-primary-500 transition">
                        Rings
                      </Link>
                    </li>
                    <li>
                      <Link to="/category/necklaces" className="hover:text-primary-500 transition">
                        Necklaces
                      </Link>
                    </li>
                    <li>
                      <Link to="/category/earrings" className="hover:text-primary-500 transition">
                        Earrings
                      </Link>
                    </li>
                    <li>
                      <Link to="/collections" className="hover:text-primary-500 transition">
                        Collections
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-200 tracking-tight">
                    Company
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-400">
                    <li>
                      <Link to="/about" className="hover:text-primary-500 transition">About</Link>
                    </li>
                    <li>
                      <Link to="/contact" className="hover:text-primary-500 transition">Contact</Link>
                    </li>
                    <li>
                      <Link to="/faq" className="hover:text-primary-500 transition">
                        FAQ
                      </Link>
                    </li>
                    <li>
                      <Link to="/admin/login" className="hover:text-primary-500 transition">
                        Admin
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-200 tracking-tight">
                    Legal
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-400">
                    <li>
                      <Link to="/privacy" className="hover:text-primary-500 transition">
                        Privacy
                      </Link>
                    </li>
                    <li>
                      <Link to="/terms" className="hover:text-primary-500 transition">Terms</Link>
                    </li>
                    <li>
                      <Link to="/shipping" className="hover:text-primary-500 transition">
                        Shipping
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom */}
            <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-neutral-500">
                © 2025 Aura Fine Jewelry. All rights reserved.
              </p>
              <div className="flex items-center gap-2">
                <a href="#"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition text-neutral-400 hover:text-primary-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="h-4 w-4">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition text-neutral-400 hover:text-primary-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="h-4 w-4">
                    <path
                      d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"
                    ></path>
                  </svg>
                </a>
                <a href="#"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition text-neutral-400 hover:text-primary-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="h-4 w-4">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                    </path>
                    <rect width="4" height="12" x="2" y="9"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;