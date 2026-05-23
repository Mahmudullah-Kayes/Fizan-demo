import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Cart from './components/layout/Cart';
import { Hero, FeaturedCategory, FeaturedProduct, StatsSection, ProductCatalog } from './components/home';
import ProductDetails from './components/home/ProductDetails';
import Footer from './components/layout/Footer';

import AdminLogin from './components/auth/admin/AdminLoginForm';
import AdminDashboard from './components/dashboard/admin/overview/Dashboard';
import Orders from './components/dashboard/admin/orders/Orders';

// ScrollToTop Component
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Home Page Component
function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedCategory />
      <FeaturedProduct />
      <StatsSection />
    </main>
  );
}

// Layout wrapper component
function Layout({ children }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    // Admin routes without navbar/footer
    return <div className="min-h-screen">{children}</div>;
  }

  // Regular routes with navbar/footer
  return (
    <div className="min-h-screen bg-[#F2F4F8]">
      <Navbar />
      {children}
      <Footer />
      <Cart />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductCatalog />} />
          <Route path="/product/:id" element={<ProductDetails />} />

          <Route path="/admin/msmin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/orders" element={<Orders />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;