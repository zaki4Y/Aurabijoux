import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Shop = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMetal, setSelectedMetal] = useState('all');
  const [selectedStone, setSelectedStone] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [ref, , hasIntersected] = useIntersectionObserver();
  const location = useLocation();

  const categories = ['all', 'rings', 'necklaces', 'earrings', 'bracelets'];
  const metals = ['all', 'gold', 'silver', 'platinum'];
  const stones = ['all', 'diamond', 'pearl', 'sapphire', 'emerald', 'ruby'];

  // Fetch API products on mount
  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setAllProducts(data || []);
        setFilteredProducts(data || []);
      } catch (error) {
        console.error('Failed to load API products:', error);
        setError('Unable to load products. Please ensure the backend server is running on port 4242.');
        showToast('Failed to load products', 'error');
        // Set empty arrays to prevent crashes
        setAllProducts([]);
        setFilteredProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [showToast]);

  // Filter products when dependencies change
  useEffect(() => {
    let filtered = allProducts;
    const searchParams = new URLSearchParams(location.search);
    const searchQuery = searchParams.get('search')?.toLowerCase();

    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery) || 
        p.description.toLowerCase().includes(searchQuery) ||
        p.category.toLowerCase().includes(searchQuery)
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    if (selectedMetal !== 'all') {
      filtered = filtered.filter(p => p.metal === selectedMetal);
    }
    if (selectedStone !== 'all') {
      filtered = filtered.filter(p => p.stone === selectedStone);
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, selectedMetal, selectedStone, allProducts, location.search]);

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to cart!`, 'success', 3000);
  };

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury">
        <div className="text-center mb-xxl">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>Shop All Products</h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-100 max-w-2xl mx-auto leading-relaxed">
            Discover our complete collection of fine jewelry
          </p>
        </div>

        {/* Filters */}
        <div className="mb-xxl">
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-neutral-300 rounded-lg focus:border-primary-500 focus:outline-none dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-100"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-2">Metal</label>
              <select
                value={selectedMetal}
                onChange={(e) => setSelectedMetal(e.target.value)}
                className="px-4 py-2 border border-neutral-300 rounded-lg focus:border-primary-500 focus:outline-none dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-100"
              >
                {metals.map(metal => (
                  <option key={metal} value={metal}>{metal.charAt(0).toUpperCase() + metal.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-2">Stone</label>
              <select
                value={selectedStone}
                onChange={(e) => setSelectedStone(e.target.value)}
                className="px-4 py-2 border border-neutral-300 rounded-lg focus:border-primary-500 focus:outline-none dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-100"
              >
                {stones.map(stone => (
                  <option key={stone} value={stone}>{stone.charAt(0).toUpperCase() + stone.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div className="text-center py-xxl">
            <div className="max-w-md mx-auto bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
              <p className="text-red-800 dark:text-red-200 mb-4">{error}</p>
              <button
                onClick={() => {
                  setIsLoading(true);
                  setError(null);
                  const loadProducts = async () => {
                    try {
                      const response = await fetch('/api/products');
                      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                      const data = await response.json();
                      setAllProducts(data || []);
                      setFilteredProducts(data || []);
                      setError(null);
                    } catch (err) {
                      setError('Unable to load products. Please ensure the backend server is running on port 4242.');
                    } finally {
                      setIsLoading(false);
                    }
                  };
                  loadProducts();
                }}
                className="btn-primary"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="card-enhanced p-0 overflow-hidden group-hover:shadow-layered dark:bg-neutral-800 dark:border-neutral-700">
                    <div className="relative aspect-square overflow-hidden dark:bg-neutral-900">
                      <div className="absolute inset-0 image-zoom">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      {product.originalPrice && (
                        <div className="absolute top-4 left-4 bg-semantic-error text-neutral-100 text-sm font-medium px-3 py-1 rounded-full shadow-medium animate-pulse-soft z-10">
                          Sale
                        </div>
                      )}
                    </div>
                    <div className="p-6 bg-gradient-to-b from-neutral-100 to-white dark:from-neutral-900 dark:to-neutral-800">
                      <h3 className="text-card mb-2 group-hover:text-primary-500 transition-colors duration-300 dark:text-primary-100 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-sm text-neutral-700 dark:text-neutral-100 mb-4 leading-relaxed line-clamp-2 h-10">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
                            {product.price.toLocaleString()} DH
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-semantic-error line-through opacity-75">
                              {product.originalPrice.toLocaleString()} DH
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
                <div className="mt-4">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(product);
                    }}
                    className="w-full btn-primary"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-xxl">
            <p className="text-xl text-neutral-700">No products found matching your filters.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Shop;
