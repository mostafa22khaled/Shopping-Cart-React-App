import React, { createContext, useEffect, useState } from "react";
export const ShoppingCartContext = createContext({});
const initialCartitems = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems"))
  : [];
const ShoppingCartContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(initialCartitems);
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);
  return (
    <ShoppingCartContext.Provider value={{ cartItems, setCartItems }}>
      {children}
    </ShoppingCartContext.Provider>
  );
};

export default ShoppingCartContextProvider;
