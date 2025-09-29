import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    // 1. Tambahkan ID unik untuk setiap item di keranjang
    const newItem = { ...product, cartItemId: Date.now(), status: 'pending' };
    setCartItems(prevItems => [...prevItems, newItem]);
  };

  // 2. Buat fungsi baru untuk menghapus item berdasarkan ID uniknya
  const removeFromCart = (cartItemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.cartItemId !== cartItemId));
  };

  const processCheckout = () => {
    setCartItems(prevItems => 
      prevItems.map(item => ({ ...item, status: 'success' }))
    );
  };
  
  return (
    // 3. Sediakan fungsi removeFromCart ke seluruh aplikasi
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, processCheckout }}>
      {children}
    </CartContext.Provider>
  );
};