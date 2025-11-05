import React, {useState, createContext, useEffect } from "react";
import all_product from "../Components/Assets/all_product";

export const ShopContext = createContext();

const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < all_product.length + 1; index++) {
    cart[index] = 0;
  }
  return cart;
};

const CART_STORAGE_KEY = 'ecommerce_cart';

const getInitialCart = () => {
  if (typeof window !== 'undefined') {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    return savedCart ? JSON.parse(savedCart) : getDefaultCart();
  }
  return getDefaultCart();
};

const ShopContextProvider = (props) => {
  const [cartItems, setCartItems] = useState(getInitialCart());

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }
  }, [cartItems]);

  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) - 1)
    }));
  }

  const getTotalCartAmount =() =>{
    let totalAmount =0;
    for(const item in cartItems)
    {
      if(cartItems[item]>0)
      {
        let itemInfo =all_product.find((product)=> product.id===Number(item))
        totalAmount += cartItems[item] * itemInfo.new_price;
      }
    }
    return totalAmount;   
  }

  const getTotalCartItems =() =>{
    let totalItem =0;
    for(const item in cartItems)
    {
      if(cartItems[item]>0)
      {
        totalItem+= cartItems[item];
      }
    }
    return totalItem;
  }
  const contextValue = {getTotalCartItems,getTotalCartAmount, all_product,cartItems,addToCart,removeFromCart};
  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider;


