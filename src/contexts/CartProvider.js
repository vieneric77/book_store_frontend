import React, { createContext, useContext, useState, useEffect } from 'react';
import cartService from '../services/cartService';
import localCartService from '../services/localCartService';
import authService from '../services/authService';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isAuthenticated = authService.isAuthenticated();

  // --- Load cart khi component mount ---
  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  const loadCart = async () => {
    try {
      setLoading(true);
      setError('');

      let fetchedCart;

      if (isAuthenticated) {
        fetchedCart = await cartService.getCart();

        // Nếu server trả về string JSON → parse
        if (typeof fetchedCart === 'string') {
          fetchedCart = JSON.parse(fetchedCart);
        }

        // đảm bảo luôn có items là mảng
        if (!fetchedCart.items) fetchedCart.items = [];
        setCart(fetchedCart);

      } else {
        const localCart = localCartService.getLocalCart();
        setCart(localCart);
      }
    } catch (err) {
      console.error('Error loading cart:', err);
      setError(err.message);
      setCart({ items: [], totalAmount: 0 });
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, quantity = 1) => {
    try {
      setLoading(true);
      setError('');

      if (isAuthenticated) {
        const updatedCart = await cartService.addToCart(product, quantity);

        // parse nếu server trả về string
        const finalCart = typeof updatedCart === 'string' ? JSON.parse(updatedCart) : updatedCart;
        if (!finalCart.items) finalCart.items = [];
        setCart(finalCart);

      } else {
        const updatedCart = localCartService.addToLocalCart(product, quantity);
        setCart(updatedCart);
      }
    } catch (err) {
      console.error('Error adding to cart:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      setLoading(true);
      setError('');

      if (isAuthenticated) {
        const updatedCart = await cartService.removeFromCart(productId);
        const finalCart = typeof updatedCart === 'string' ? JSON.parse(updatedCart) : updatedCart;
        if (!finalCart.items) finalCart.items = [];
        setCart(finalCart);
      } else {
        const updatedCart = localCartService.removeFromLocalCart(productId);
        setCart(updatedCart);
      }
    } catch (err) {
      console.error('Error removing from cart:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateCartItem = async (productId, quantity) => {
    try {
      setLoading(true);
      setError('');

      if (isAuthenticated) {
        const updatedCart = await cartService.updateCartItem(productId, quantity);
        const finalCart = typeof updatedCart === 'string' ? JSON.parse(updatedCart) : updatedCart;
        if (!finalCart.items) finalCart.items = [];
        setCart(finalCart);
      } else {
        const updatedCart = localCartService.updateLocalCartItem(productId, quantity);
        setCart(updatedCart);
      }
    } catch (err) {
      console.error('Error updating cart:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      setError('');

      if (isAuthenticated) {
        const updatedCart = await cartService.clearCart();
        const finalCart = typeof updatedCart === 'string' ? JSON.parse(updatedCart) : updatedCart;
        setCart(finalCart || { items: [], totalAmount: 0 });
      } else {
        localCartService.clearLocalCart();
        setCart({ items: [], totalAmount: 0 });
      }
    } catch (err) {
      console.error('Error clearing cart:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const syncCartOnLogin = async () => {
    try {
      setLoading(true);
      setError('');

      const localCart = localCartService.getLocalCart();
      if (localCart.items.length > 0) {
        await Promise.all(localCart.items.map(item =>
          cartService.addToCart({
            id: item.productId,
            nameProduct: item.name,
            priceProduct: item.price,
            imageUrl: item.imageUrl
          }, item.quantity)
        ));
        localCartService.clearLocalCart();
      }

      await loadCart();
    } catch (err) {
      console.error('Error syncing cart on login:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getCartItemCount = () => {
    return cart.items?.reduce((total, item) => total + item.quantity, 0) || 0;
  };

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
        syncCartOnLogin,
        getCartItemCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
