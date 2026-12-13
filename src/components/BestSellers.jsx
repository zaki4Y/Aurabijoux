import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const BestSellers = () => {
  const { addToCart } = useCart();
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const { showToast } = useToast();
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const navigate = useNavigate();

  const bestSellers = [
    {
      id: 1,
      name: "Eternal Diamond Ring",
      price: 3500,
      originalPrice: 4200,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&crop=center",
      description: "A stunning diamond ring featuring a brilliant-cut center stone with delicate pavé setting."
    },
    {
      id: 3,
      name: "Sapphire Stud Earrings",
      price: 1200,
      image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=400&h=400&fit=crop&crop=center",
      description: "Classic sapphire and diamond stud earrings in 18k white gold."
    },
    {
      id: 5,
      name: "Emerald Halo Ring",
      price: 4800,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&crop=center",
      description: "Breathtaking emerald center stone surrounded by a halo of brilliant diamonds."
    },
    {
      id: 6,
      name: "Diamond Tennis Bracelet",
      price: 3200,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=400&fit=crop&crop=center",
      description: "Classic tennis bracelet featuring perfectly matched round diamonds."
    }
  ];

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
            Our most beloved pieces, chosen by customers who appreciate exceptional quality and timeless design
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          {bestSellers.map((product, index) => (
            <div
              key={product.id}
              className="group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="card-enhanced p-0 overflow-hidden group-hover:shadow-layered dark:bg-neutral-800 dark:border-neutral-700">
                <div className="relative aspect-square overflow-hidden bg-neutral-50 dark:bg-neutral-900">
                  <div className="absolute inset-0 image-zoom">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                    />
                  </div>
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {product.originalPrice && (
                    <div className="absolute top-4 left-4 bg-semantic-error text-neutral-100 text-sm font-medium px-3 py-1 rounded-full shadow-medium animate-pulse-soft z-10">
                      Sale
                    </div>
                  )}
                  {/* Quick view button */}
                  {hoveredProduct === product.id && (
                    <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 pointer-events-auto bg-transparent z-20">
                      <div className="flex flex-col gap-3">
                        <button
                          id={`add-to-cart-${product.id}`}
                          onClick={() => handleAddToCart(product)}
                          className="btn-primary transform scale-90 group-hover:scale-100 transition-all duration-300 hover:shadow-glow-strong ripple-effect"
                        >
                          Add to Cart
                        </button>
                        <button
                          className="btn-secondary bg-white/90 dark:bg-neutral-700/80 backdrop-blur-sm text-neutral-900 dark:text-neutral-100 transform scale-90 group-hover:scale-100 transition-all duration-300"
                          onClick={() => navigate(`/product/${product.id}`)}
                        >
                          Quick View
                        </button>
                      </div>
                    </div>
                  )}
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-6 bg-gradient-to-b from-neutral-100 to-white dark:from-neutral-900 dark:to-neutral-800">
                  <h3 className="text-card mb-2 group-hover:text-primary-500 transition-colors duration-300 dark:text-primary-100">
                    {product.name}
                  </h3>
                  <p className="text-sm text-neutral-700 dark:text-neutral-200 mb-4 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
                        ${product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-semantic-error line-through opacity-75">
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-semantic-success dark:text-semantic-success bg-semantic-success/10 dark:bg-semantic-success/20 px-2 py-1 rounded-full font-medium">
                      In Stock
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-xxl">
          <Link
            to="/shop"
            className="inline-block btn-primary"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;