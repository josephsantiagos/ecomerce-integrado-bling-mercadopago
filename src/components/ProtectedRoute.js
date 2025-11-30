import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { navigate } from '../utils/navigation';

const ProtectedRoute = ({ children }) => {
  const { cart } = useCart();

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart]);

  if (cart.length === 0) {
    return null;
  }

  return children;
};

export default ProtectedRoute;

