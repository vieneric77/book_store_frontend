import api from './api';
import localCartService from './localCartService';
import authService from './authService';

const cartService = {
  // Lấy giỏ hàng
  getCart: async () => {
    if (authService.isAuthenticated()) {
      if (authService.isAdmin()) return { items: [] }; // Admin không có giỏ hàng
      const response = await api.get('/api/cart');
      return response.data;
    } else {
      return localCartService.getCart();
    }
  },

  // Thêm sản phẩm vào giỏ
  addToCart: async (productId, quantity = 1) => {
    if (authService.isAuthenticated()) {
      if (authService.isAdmin()) throw new Error('Admin không thể thêm sản phẩm vào giỏ hàng');
      const response = await api.post(`/api/cart/add`, null, {
        params: { productId, quantity },
      });
      return response.data;
    } else {
      return localCartService.addToCart(productId, quantity);
    }
  },

  // Xóa sản phẩm khỏi giỏ
  removeFromCart: async (cartItemId) => {
    if (authService.isAuthenticated()) {
      if (authService.isAdmin()) throw new Error('Admin không có giỏ hàng');
      const response = await api.delete(`/api/cart/remove/${cartItemId}`);
      return response.data;
    } else {
      return localCartService.removeItem(cartItemId);
    }
  },

  // Cập nhật số lượng
  updateCartItem: async (cartItemId, quantity) => {
    if (authService.isAuthenticated()) {
      if (authService.isAdmin()) throw new Error('Admin không có giỏ hàng');
      const response = await api.put(`/api/cart/update/${cartItemId}`, { quantity });
      return response.data;
    } else {
      return localCartService.updateLocalCartItem(cartItemId, quantity);
    }
  },

  // Xóa toàn bộ giỏ hàng
  clearCart: async () => {
    if (authService.isAuthenticated()) {
      if (authService.isAdmin()) return;
      await api.delete('/api/cart/clear');
    } else {
      return localCartService.clearCart();
    }
  },
};

export default cartService;
