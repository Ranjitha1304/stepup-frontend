import { createContext, useContext, useState, useEffect } from "react";
import api from "../api"; // Axios instance

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      fetchCart();
    } else {
      setCartItems([]);
      setCount(0);
      setLoading(false);
    }
  }, []);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await api.get("cart/"); 
      setCartItems(res.data.items || []);
      setCount(res.data.items?.reduce((sum, item) => sum + item.quantity, 0) || 0);
    } catch (err) {
      console.error("Failed to fetch cart", err);
      setCartItems([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, sizeId, colorId, quantity = 1) => {
    try {
      await api.post("cart/add/", {
        product_id: product.id,
        size_id: sizeId,
        color_id: colorId,
        quantity,
      });
      await fetchCart();
    } catch (err) {
      console.error("Error adding to cart", err);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await api.delete(`cart/remove/${cartItemId}/`);
      await fetchCart();
    } catch (err) {
      console.error("Error removing from cart", err);
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
    try {
      await api.post(`cart/update/${cartItemId}/`, { quantity });
      await fetchCart();
    } catch (err) {
      console.error("Error updating cart", err);
    }
  };

  const updateSize = async (cartItemId, newSize) => {
    try {
      await api.post(`cart/update/${cartItemId}/`, {
        size_id: newSize.id,
        quantity: 1,
      });
      await fetchCart();
    } catch (err) {
      console.error("Error updating size", err);
    }
  };

  const updateColor = async (cartItemId, newColor) => {
    try {
      await api.post(`cart/update/${cartItemId}/`, {
        color_id: newColor.id,
        quantity: 1,
      });
      await fetchCart();
    } catch (err) {
      console.error("Error updating color", err);
    }
  };

  // ✅ Clear cart state (for logout)
  const clearCart = () => {
    setCartItems([]);
    setCount(0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        count,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateSize,
        updateColor,
        fetchCart,
        clearCart, // exposed for TopNavbar
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
