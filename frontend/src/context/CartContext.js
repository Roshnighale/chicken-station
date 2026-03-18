// client/src/context/CartContext.js
// Global cart state management using React Context API

import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Load cart from localStorage on initial render
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem('cs_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cs_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // ── Add item to cart ────────────────────────────────────────────────────────
  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i._id === item._id);
      if (existing) {
        toast.success(`${item.name} quantity updated! 🍗`);
        return prev.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      toast.success(`${item.name} added to cart! 🛒`);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // ── Remove item completely ──────────────────────────────────────────────────
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i._id !== id));
    toast.info('Item removed from cart');
  };

  // ── Update quantity ─────────────────────────────────────────────────────────
  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i._id === id ? { ...i, quantity } : i))
    );
  };

  // ── Clear entire cart ───────────────────────────────────────────────────────
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cs_cart');
  };

  // ── Derived values ──────────────────────────────────────────────────────────
  const cartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);
  const cartTotal = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
