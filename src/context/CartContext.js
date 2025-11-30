import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [userId, setUserId] = useState(null);

  // Obter userId do localStorage diretamente para evitar dependência circular
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setUserId(user.id || null);
      } catch (e) {
        setUserId(null);
      }
    }
  }, []);

  // Observar mudanças no localStorage para detectar login/logout
  useEffect(() => {
    const handleStorageChange = () => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          setUserId(user.id || null);
        } catch (e) {
          setUserId(null);
        }
      } else {
        setUserId(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    // Verificar a cada segundo para mudanças locais (não dispara evento storage)
    const interval = setInterval(() => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          if (user.id !== userId) {
            setUserId(user.id || null);
          }
        } catch (e) {
          if (userId !== null) setUserId(null);
        }
      } else {
        if (userId !== null) setUserId(null);
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [userId]);

  useEffect(() => {
    // Carregar carrinho do localStorage
    const cartKey = userId ? `cart_${userId}` : 'cart_guest';
    const savedCart = localStorage.getItem(cartKey);
    
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    } else {
      setCart([]);
    }
    
    // Se usuário fez login, mesclar carrinho do guest com o do usuário
    if (userId) {
      const guestCart = localStorage.getItem('cart_guest');
      if (guestCart) {
        const guestItems = JSON.parse(guestCart);
        if (guestItems.length > 0) {
          setCart((prevCart) => {
            const merged = [...prevCart];
            guestItems.forEach((guestItem) => {
              const existing = merged.find((item) => item.id === guestItem.id);
              if (existing) {
                existing.quantity += guestItem.quantity;
              } else {
                merged.push(guestItem);
              }
            });
            return merged;
          });
          localStorage.removeItem('cart_guest');
        }
      }
    }
  }, [userId]);

  useEffect(() => {
    // Salvar carrinho no localStorage sempre que mudar
    const cartKey = userId ? `cart_${userId}` : 'cart_guest';
    if (cart.length > 0 || localStorage.getItem(cartKey)) {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    }
  }, [cart, userId]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    const cartKey = userId ? `cart_${userId}` : 'cart_guest';
    localStorage.removeItem(cartKey);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

