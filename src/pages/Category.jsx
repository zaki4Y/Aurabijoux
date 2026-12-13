import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Category = () => {
  const { category } = useParams();
  const categoryProducts = products.filter(p => p.category === category);
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [ref, , hasIntersected] = useIntersectionObserver();

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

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
          }`}>{categoryName}</h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-100 max-w-2xl mx-auto leading-relaxed">
            Explore our curated collection of {categoryName.toLowerCase()}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          {categoryProducts.map((product, index) => (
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
                        className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                      />
                    </div>
                    {product.originalPrice && (
                      <div className="absolute top-4 left-4 bg-semantic-error text-neutral-100 text-sm font-medium px-3 py-1 rounded-full shadow-medium animate-pulse-soft z-10">
                        Sale
                      </div>
                    )}
                  </div>
                  <div className="p-6 bg-gradient-to-b from-neutral-100 to-white dark:from-neutral-900 dark:to-neutral-800">
                    <h3 className="text-card mb-2 group-hover:text-primary-500 transition-colors duration-300 dark:text-primary-100">
                      {product.name}
                    </h3>
                    <p className="text-sm text-neutral-700 dark:text-neutral-100 mb-4 leading-relaxed line-clamp-2">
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

        {categoryProducts.length === 0 && (
          <div className="text-center py-xxl">
            <p className="text-xl text-neutral-700 dark:text-neutral-200">No products found in this category.</p>
            <Link to="/shop" className="btn-primary mt-6 inline-block">Browse All Products</Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Category;

