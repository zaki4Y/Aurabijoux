import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const BestSellers = () => {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [ref, , hasIntersected] = useIntersectionObserver();
  const [bestSellers, setBestSellers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCurrent = true;

    fetch('/api/products')
      .then((response) => {
        if (!response.ok) throw new Error('Product catalog request failed');
        return response.json();
      })
      .then((products) => {
        if (!Array.isArray(products)) throw new Error('Product catalog response is invalid');
        if (isCurrent) {
          setBestSellers(products.filter((product) => product.isBestseller && product.inStock).slice(0, 4));
        }
      })
      .catch((error) => console.error('Failed to load best sellers:', error))
      .finally(() => { if (isCurrent) setIsLoading(false); });

    return () => { isCurrent = false; };
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to cart!`, 'success', 3000);
  };

  return (
    <section ref={ref} className={`py-xxxl bg-neutral-100 dark:bg-neutral-900 transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury">
        <div className="text-center mb-xxl">
          <h2 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          } dark:text-primary-100`}>Best Sellers</h2>
          <p className="text-lg text-neutral-700 dark:text-neutral-200 max-w-2xl mx-auto leading-relaxed">
            Our most loved pieces, chosen for their lasting design and detail.
          </p>
        </div>

        {isLoading ? (
          <p className="text-center text-neutral-700 dark:text-neutral-200" role="status">Loading featured pieces…</p>
        ) : bestSellers.length === 0 ? (
          <p className="text-center text-neutral-700 dark:text-neutral-200">Our featured pieces will be here soon.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
            {bestSellers.map((product, index) => (
              <article key={product.id} className="group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="card-enhanced p-0 overflow-hidden dark:bg-neutral-800 dark:border-neutral-700">
                  <Link to={`/product/${product.id}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400">
                    <div className="relative aspect-square overflow-hidden bg-neutral-50 dark:bg-neutral-900">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                      />
                      {product.originalPrice && (
                        <span className="absolute top-4 left-4 bg-semantic-error text-neutral-100 text-sm font-medium px-3 py-1 rounded-full">
                          Sale
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-card mb-2 group-hover:text-primary-500 transition-colors dark:text-primary-100">{product.name}</h3>
                      <p className="text-sm text-neutral-700 dark:text-neutral-200 mb-4 leading-relaxed line-clamp-2">{product.description}</p>
                    </div>
                  </Link>
                  <div className="px-6 pb-6 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-lg font-medium text-neutral-900 dark:text-neutral-100">{product.price.toLocaleString()} MAD</span>
                      {product.originalPrice && (
                        <span className="text-sm text-semantic-error line-through">{product.originalPrice.toLocaleString()} MAD</span>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="shrink-0 rounded-full border border-neutral-400 px-3 py-2 text-sm font-medium text-neutral-900 transition-colors hover:border-primary-500 hover:bg-primary-500 hover:text-ink-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 dark:border-neutral-600 dark:text-neutral-100"
                      aria-label={`Add ${product.name} to cart`}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="text-center mt-xxl">
          <Link to="/shop" className="inline-block btn-primary">View All Products</Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
