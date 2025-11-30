import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './components/Cart';
import Checkout from './pages/Checkout';
import Footer from './components/Footer';
import AdminBanners from './pages/AdminBanners';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import Returns from './pages/Returns';
import ShippingPolicy from './pages/ShippingPolicy';
import CheckoutSuccess from './pages/CheckoutSuccess';
import CheckoutFailure from './pages/CheckoutFailure';
import CheckoutPending from './pages/CheckoutPending';
import { getCurrentPath, subscribe } from './utils/navigation';
import './App.css';

function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath());

  useEffect(() => {
    const unsubscribe = subscribe((path) => {
      setCurrentPath(path);
    });
    return unsubscribe;
  }, []);

  const renderPage = () => {
    // Verifica se é rota de produto (ex: /product/123)
    const productMatch = currentPath.match(/^\/product\/(\d+)$/);
    if (productMatch) {
      return <ProductDetail productId={productMatch[1]} />;
    }

    switch (currentPath) {
      case '/':
        return <Products />;
      case '/login':
        return <Login />;
      case '/register':
        return <Register />;
      case '/cart':
        return <Cart />;
      case '/checkout':
        return <Checkout />;
      case '/admin/banners':
        return <AdminBanners />;
      case '/politica-privacidade':
        return <PrivacyPolicy />;
      case '/termos-uso':
        return <TermsOfUse />;
      case '/trocas-devolucoes':
        return <Returns />;
      case '/politica-entrega':
        return <ShippingPolicy />;
      case '/checkout/success':
        return <CheckoutSuccess />;
      case '/checkout/failure':
        return <CheckoutFailure />;
      case '/checkout/pending':
        return <CheckoutPending />;
      default:
        return <Products />;
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="App min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            {renderPage()}
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
