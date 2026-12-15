import React, { useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoadingScreen from './components/LoadingScreen';

// Components
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import UnicornBackground from './components/UnicornBackground';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Category from './pages/Category';
import Collections from './pages/Collections';
import CollectionDetail from './pages/CollectionDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Shipping from './pages/Shipping';
import Returns from './pages/Returns';
import SizeGuide from './pages/SizeGuide';
import Care from './pages/Care';
import Checkout from './pages/Checkout';
import Cart from './pages/Cart';
import FAQ from './pages/FAQ';
import Success from './pages/Success';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProductForm from './pages/ProductForm';

function LegacyProductRedirect() {
  const { id } = useParams();
  return <Navigate to={`/product/${id}`} replace />;
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    try {
      localStorage.removeItem('adminToken');
      localStorage.setItem('theme', 'dark');
    } catch (error) {
      // localStorage might not be available
      console.warn('localStorage not available:', error);
    }
  }, []);

  return (
    <ToastProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <UnicornBackground />
          <div className="flex flex-col min-h-screen transition-colors duration-300 relative z-10">
            <a href="#main-content" className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-primary-500 px-4 py-3 font-medium text-ink-950 focus:not-sr-only focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-primary-300">
              Skip to main content
            </a>
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-grow pt-24 focus:outline-none">
              <Routes>
                <Route path="/" element={<Home />} />
                {/* Legacy routes used by automated tests */}
                <Route path="/products" element={<Navigate to="/shop" replace />} />
                <Route path="/products/:id" element={<LegacyProductRedirect />} />
                <Route path="/login" element={<Navigate to="/admin/login" replace />} />

                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/category/:category" element={<Category />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/collection/:id" element={<CollectionDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/shipping" element={<Shipping />} />
                <Route path="/returns" element={<Returns />} />
                <Route path="/size-guide" element={<SizeGuide />} />
                <Route path="/care" element={<Care />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/success" element={<Success />} />
                
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route 
                  path="/admin" 
                  element={
                    <ProtectedRoute>
                      <Suspense fallback={<LoadingScreen />}>
                        <AdminDashboard />
                      </Suspense>
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/add" 
                  element={
                    <ProtectedRoute>
                      <Suspense fallback={<LoadingScreen />}>
                        <ProductForm />
                      </Suspense>
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/edit/:id" 
                  element={
                    <ProtectedRoute>
                      <Suspense fallback={<LoadingScreen />}>
                        <ProductForm />
                      </Suspense>
                    </ProtectedRoute>
                  } 
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </ToastProvider>
  );
}

export default App;
