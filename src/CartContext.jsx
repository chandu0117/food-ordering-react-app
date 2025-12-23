import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (item) => {
  const updatedCart = [...cartItems, item];
  setCartItems(updatedCart);
}

  const removeFromCart = (id) => {
  const updatedCart = cartItems.filter((item) => {
    return item.id !== id;
  });
  setCartItems(updatedCart);
};


  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
