import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { createCheckoutSession } from '../services/checkout';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [ref, , hasIntersected] = useIntersectionObserver();

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error(`Product catalog request failed with status ${response.status}`);
        }
        const products = await response.json();
        if (!Array.isArray(products)) {
          throw new Error('Product catalog response is invalid');
        }
        const foundProduct = products.find(p => Number(p.id) === Number(id));
        setProduct(foundProduct || null);
      } catch (error) {
        console.error('Error loading product:', error);
        setProduct(null);
        setError('The product catalog could not be loaded. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  const images = product ? (product.images || [product.image]) : [];

  const handleAddToCart = () => {
    if (product?.inStock) {
      addToCart(product);
      showToast(`${product.name} added to cart!`, 'success', 3000);
    }
  };

  const handleBuyNow = async () => {
    if (!product?.inStock) return;
    
    try {
      window.location.href = await createCheckoutSession([{ id: product.id, quantity: 1 }]);
    } catch (error) {
      console.error('Error:', error);
      showToast('We could not start checkout. Please try again.', 'error');
    }
  };

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      {loading ? (
        <div role="status" aria-label="Loading product" className="flex justify-center items-center min-h-[50vh]">
          <div aria-hidden="true" className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : error ? (
        <div className="container-luxury text-center">
          <h1 className="text-section mb-6">Unable to Load Product</h1>
          <p className="text-neutral-700 dark:text-neutral-100 mb-6">{error}</p>
          <Link to="/shop" className="btn-primary">Back to Shop</Link>
        </div>
      ) : !product ? (
        <div className="container-luxury text-center">
          <h1 className="text-section mb-6">Product Not Found</h1>
          <Link to="/shop" className="btn-primary">Back to Shop</Link>
        </div>
      ) : (
        <div className="container-luxury">
          <div className="mb-8">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex min-h-11 items-center gap-2 px-3 text-neutral-700 dark:text-neutral-100 dark:hover:text-primary-300 hover:text-primary-500 transition-colors duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-xxl">
            {/* Image Gallery */}
            <div>
              <div className="relative aspect-square mb-6 rounded-lg overflow-hidden dark:bg-neutral-800">
                <div className="absolute inset-0 image-zoom">
                  <img
                    src={images[selectedImageIndex]}
                    alt={product.name}
                    className="w-full h-full object-contain p-4"
                  />
                </div>
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      type="button"
                      aria-label={`Show product image ${index + 1} of ${images.length}`}
                      aria-pressed={selectedImageIndex === index}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        selectedImageIndex === index
                          ? 'border-primary-500 shadow-glow'
                          : 'border-neutral-300 hover:border-primary-300'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-6">
                <h1 className="text-section-gradient mb-4 dark:text-primary-100">{product.name}</h1>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-3xl font-medium text-neutral-900 dark:text-neutral-100">
                    {product.price.toLocaleString()} DH
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-semantic-error line-through">
                        {product.originalPrice.toLocaleString()} DH
                      </span>
                      <span className="bg-semantic-error text-neutral-100 text-sm font-medium px-3 py-1 rounded-full">
                        Sale
                      </span>
                    </>
                  )}
                </div>
                <p className="text-lg text-neutral-700 dark:text-neutral-100 leading-relaxed mb-8">
                  {product.description}
                </p>
              </div>

              {/* Product Details */}
              {product.details && (
                <div className="mb-8 p-6 dark:bg-neutral-900/70 rounded-lg">
                  <h3 className="text-xl font-serif font-medium mb-4 text-neutral-900 dark:text-neutral-100">Product Details</h3>
                  <dl className="space-y-3">
                    {Object.entries(product.details).map(([key, value]) => (
                      <div key={key} className="flex">
                        <dt className="font-medium text-neutral-900 dark:text-neutral-100 w-32 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}:
                        </dt>
                        <dd className="text-neutral-700 dark:text-neutral-200">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Add to Cart */}
              <div className="space-y-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="w-full btn-primary text-lg py-6 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="block w-full btn-secondary text-center text-lg py-6 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Buy Now
                </button>
              </div>

              {/* Additional Info */}
              <div className="mt-8 pt-8 border-t border-neutral-300">
                <div className="space-y-4 text-sm text-neutral-700 dark:text-neutral-200">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-semantic-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Free shipping on orders of 500 MAD or more</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>30-Day Return Policy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductDetail;

