import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { collections } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const CollectionDetail = () => {
  const { id } = useParams();
  const collection = collections.find(c => c.id === parseInt(id));
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [ref, , hasIntersected] = useIntersectionObserver();

  if (!collection) {
    return (
      <div className="container-luxury py-xxxl text-center">
        <h1 className="text-section mb-6">Collection Not Found</h1>
        <Link to="/collections" className="btn-primary">Back to Collections</Link>
      </div>
    );
  }

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to cart!`, 'success', 3000);
  };

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury">
        <div className="mb-xxl">
          <div className="relative h-96 rounded-lg overflow-hidden mb-8">
            <img
              src={collection.image}
              alt={collection.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-neutral-100">
              <h1 className="text-section mb-4 dark:text-primary-100">{collection.name}</h1>
              <p className="text-xl max-w-2xl dark:text-neutral-100">{collection.description}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          {collection.products.map((product, index) => (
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
                  </div>
                  <div className="p-6 bg-gradient-to-b from-neutral-100 to-white dark:from-neutral-900 dark:to-neutral-800">
                    <h3 className="text-card mb-2 group-hover:text-primary-500 transition-colors duration-300 dark:text-primary-100">
                      {product.name}
                    </h3>
                    <p className="text-sm text-neutral-700 dark:text-neutral-100 mb-4 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
                        {product.price.toLocaleString()} DH
                      </span>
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
      </div>
    </section>
  );
};

export default CollectionDetail;

