import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { adminFetch } from '../services/adminApi';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setLoadError(false);
    try {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Product request failed');
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Invalid product response');
      setProducts(data);
    } catch (error) {
      setLoadError(true);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const response = await adminFetch(`/api/products/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        showToast('Product deleted', 'success');
        fetchProducts();
      } else {
        showToast('Failed to delete product', 'error');
      }
    } catch (error) {
      showToast('Error deleting product', 'error');
    }
  };

  const handleLogout = async () => {
    try {
      const response = await adminFetch('/api/logout', { method: 'POST' });
      if (!response.ok) {
        throw new Error(`Logout failed with status ${response.status}`);
      }
      navigate('/admin/login');
    } catch (error) {
      console.warn('Could not revoke the admin session:', error);
      showToast('Could not confirm logout. Check your connection and try again.', 'error');
    }
  };

  return (
    <div className="min-h-screen dark:bg-neutral-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl font-serif font-medium text-neutral-900 dark:text-neutral-100">
            Admin Dashboard
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/admin/add" className="btn-primary inline-flex min-h-11 items-center justify-center px-4 py-2 rounded-md">
              Add New Product
            </Link>
            <button type="button" onClick={handleLogout} className="btn-secondary min-h-11 px-4 py-2 rounded-md">
              Logout
            </button>
          </div>
        </div>

        {isLoading ? (
          <div role="status" className="rounded-xl border border-neutral-700 bg-neutral-800 px-6 py-12 text-center text-neutral-200">
            Loading products…
          </div>
        ) : loadError ? (
          <div role="alert" className="rounded-xl border border-semantic-error/50 bg-semantic-error/10 px-6 py-8 text-center">
            <p className="text-neutral-100">We couldn’t load the product list. Please try again.</p>
            <button type="button" onClick={fetchProducts} className="btn-primary mt-5 min-h-11">
              Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-xl border border-neutral-700 bg-neutral-800 px-6 py-12 text-center">
            <h2 className="font-serif text-xl text-neutral-100">No products yet</h2>
            <p className="mt-2 text-neutral-300">Add the first piece to start building the collection.</p>
            <Link to="/admin/add" className="btn-primary mt-5 inline-flex min-h-11 items-center">Add a product</Link>
          </div>
        ) : (
        <div className="dark:bg-neutral-800 shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {products.map((product) => (
              <li key={product.id}>
                <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="flex min-w-0 items-center">
                    <img
                      className="mr-4 h-12 w-12 rounded-full object-cover"
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                    <div>
                      <p className="text-sm font-medium text-primary-600 truncate">
                        {product.name}
                      </p>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {product.price.toLocaleString()} DH
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/admin/edit/${product.id}`}
                      className="inline-flex min-h-11 items-center px-3 text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(product.id)}
                      className="min-h-11 px-3 text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
