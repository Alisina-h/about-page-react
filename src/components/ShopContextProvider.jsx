import React, { createContext, useState, useEffect } from "react";
import { products } from "../assets/assets";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

 const addToCart = (product, size) => {
  setCart(prev => {
    
    console.log(product);
    const existingItem = prev.find(
      item => item._id === product._id && item.size === size

      );

    if (existingItem) {
      return prev.map(item =>
        item._id === product._id && item.size === size
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item

      );
    }

    return [...prev, { ...product, size, quantity: 1 }];
  });
};

const removeFromCart = (productId, size) => {
  setCart(prev => prev.filter(item => !(item._id === productId && item.size === size)));
};



  return (
    <ShopContext.Provider
      value={{
        products,
        showSearch,
        setShowSearch,
        searchTerm,
        setSearchTerm,
        cart,
        addToCart,
        removeFromCart

      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
