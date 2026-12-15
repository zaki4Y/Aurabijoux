import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      try {
        const response = await fetch('/api/verify-token', {
          credentials: 'same-origin',
        });

        let data = { valid: false };
        if (response.ok) {
          data = await response.json();
        }

        if (isMounted) setIsAuthenticated(!!data.valid);
      } catch (error) {
        // The HttpOnly session cookie stays in the browser for a later retry.
        console.warn('Could not verify admin session:', error);
        if (isMounted) setIsAuthenticated(false);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    verifySession();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div role="status" aria-label="Verifying admin access" className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900">
        <div aria-hidden="true" className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{
          from: location.pathname,
          message: 'Please sign in to access the admin dashboard.',
        }}
      />
    );
  }

  return children;
};

export default ProtectedRoute;
