import React, { createContext, useContext, useState, useEffect } from 'react';
import cartService from '../services/cartService';
import localCartService from '../services/localCartService';
import authService from '../services/authService';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isAuthenticated = authService.isAuthenticated();

  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  const loadCart = async () => {
    try {
      setLoading(true);
      const data = await cartService.getCart();
      setCart(data || { items: [], totalAmount: 0 });
    } catch (err) {
      console.error('Error loading cart:', err);
      setError(err.message || 'Lỗi tải giỏ hàng');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      setLoading(true);
      await cartService.addToCart(productId, quantity);
      await loadCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      setLoading(true);
      await cartService.removeFromCart(cartItemId);
      await loadCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateCartItem = async (cartItemId, quantity) => {
    try {
      setLoading(true);
      await cartService.updateCartItem(cartItemId, quantity);
      await loadCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      await cartService.clearCart();
      setCart({ items: [], totalAmount: 0 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Đây là hàm syncCartOnLogin
  const syncCartOnLogin = async () => {
    try {
      setLoading(true);
      // Đồng bộ local cart lên server khi đăng nhập
      await localCartService.syncCartWithServer(cartService);
      await loadCart();
    } catch (err) {
      setError(err.message || 'Lỗi đồng bộ giỏ hàng');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getCartItemCount = () =>
    cart.items?.reduce((total, item) => total + (item.quantity || 0), 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        updateCartItem,
        clearCart,
        loadCart,
        getCartItemCount,
        syncCartOnLogin, // <-- thêm vào đây
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
