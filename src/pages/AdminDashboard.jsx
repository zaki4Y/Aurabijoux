import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { adminFetch } from '../services/adminApi';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      showToast('Failed to load products', 'error');
    }
  };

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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif font-medium text-neutral-900 dark:text-neutral-100">
            Admin Dashboard
          </h1>
          <div className="space-x-4">
            <Link to="/admin/add" className="btn-primary px-4 py-2 rounded-md">
              Add New Product
            </Link>
            <button onClick={handleLogout} className="btn-secondary px-4 py-2 rounded-md">
              Logout
            </button>
          </div>
        </div>

        <div className="dark:bg-neutral-800 shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {products.map((product) => (
              <li key={product.id}>
                <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
                  <div className="flex items-center">
                    <img
                      className="h-12 w-12 rounded-full object-cover mr-4"
                      src={product.image}
                      alt={product.name}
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
                  <div className="flex space-x-4">
                    <Link
                      to={`/admin/edit/${product.id}`}
                      className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
