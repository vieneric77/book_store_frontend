// 🔑 Khóa lưu giỏ hàng trong localStorage
const LOCAL_CART_KEY = 'react_shop_cart';

/*
  localCartService:
  - Quản lý toàn bộ giỏ hàng khi người dùng CHƯA đăng nhập.
  - Dữ liệu được lưu trữ trong localStorage.
  - Hỗ trợ các thao tác: thêm, xóa, cập nhật, xóa toàn bộ, đồng bộ với server.
*/
const localCartService = {
  // 🟢 1. Lấy giỏ hàng từ localStorage
  getLocalCart: () => {
    try {
      const cart = localStorage.getItem(LOCAL_CART_KEY);
      // Nếu không có, trả về giỏ hàng trống
      return cart ? JSON.parse(cart) : { items: [], totalAmount: 0 };
    } catch (error) {
      console.error('Error getting local cart:', error);
      return { items: [], totalAmount: 0 };
    }
  },

  // 🟢 2. Lưu giỏ hàng vào localStorage
  saveLocalCart: (cart) => {
    try {
      localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving local cart:', error);
    }
  },

  // 🟢 3. Thêm sản phẩm vào giỏ hàng local
  addToLocalCart: (product, quantity = 1) => {
    try {
      const cart = localCartService.getLocalCart();

      // Kiểm tra sản phẩm đã có trong giỏ chưa
      const existingItemIndex = cart.items.findIndex(item => item.product.id === product.id);

      if (existingItemIndex >= 0) {
        // Nếu có → tăng số lượng
        cart.items[existingItemIndex].quantity += quantity;
      } else {
        // Nếu chưa → thêm mới
        cart.items.push({
          id: Date.now(), // ID tạm (chỉ dùng ở local)
          product: product,
          quantity: quantity
        });
      }

      // Tính lại tổng tiền
      cart.totalAmount = cart.items.reduce((total, item) => {
        const price = item.product.priceProduct || item.product.price || 0;
        return total + (price * item.quantity);
      }, 0);

      // Lưu lại giỏ hàng
      localCartService.saveLocalCart(cart);
      return cart;
    } catch (error) {
      console.error('Error adding to local cart:', error);
      throw new Error('Không thể thêm sản phẩm vào giỏ hàng.');
    }
  },

  // 🟢 4. Xóa sản phẩm khỏi giỏ hàng local
  removeFromLocalCart: (itemId) => {
    try {
      const cart = localCartService.getLocalCart();

      // Lọc bỏ item có id tương ứng
      cart.items = cart.items.filter(item => item.id !== itemId);

      // Cập nhật tổng tiền
      cart.totalAmount = cart.items.reduce((total, item) => {
        const price = item.product.priceProduct || item.product.price || 0;
        return total + (price * item.quantity);
      }, 0);

      localCartService.saveLocalCart(cart);
      return cart;
    } catch (error) {
      console.error('Error removing from local cart:', error);
      throw new Error('Không thể xóa sản phẩm khỏi giỏ hàng.');
    }
  },

  // 🟢 5. Cập nhật số lượng sản phẩm trong giỏ hàng local
  updateLocalCartItem: (itemId, quantity) => {
    try {
      const cart = localCartService.getLocalCart();
      const itemIndex = cart.items.findIndex(item => item.id === itemId);

      if (itemIndex >= 0) {
        if (quantity <= 0) {
          // Nếu số lượng <= 0 thì xóa sản phẩm
          cart.items.splice(itemIndex, 1);
        } else {
          // Ngược lại, cập nhật lại quantity
          cart.items[itemIndex].quantity = quantity;
        }

        // Cập nhật lại tổng tiền
        cart.totalAmount = cart.items.reduce((total, item) => {
          const price = item.product.priceProduct || item.product.price || 0;
          return total + (price * item.quantity);
        }, 0);

        localCartService.saveLocalCart(cart);
      }

      return cart;
    } catch (error) {
      console.error('Error updating local cart item:', error);
      throw new Error('Không thể cập nhật giỏ hàng.');
    }
  },

  // 🟢 6. Xóa toàn bộ giỏ hàng local
  clearLocalCart: () => {
    try {
      localStorage.removeItem(LOCAL_CART_KEY);
      return { items: [], totalAmount: 0 };
    } catch (error) {
      console.error('Error clearing local cart:', error);
      throw new Error('Không thể xóa giỏ hàng.');
    }
  },

  // 🟢 7. Đồng bộ giỏ hàng local với server khi user đăng nhập
  syncCartWithServer: async (cartService) => {
    try {
      const localCart = localCartService.getLocalCart();

      if (localCart.items.length > 0) {
        // Duyệt từng item trong local cart để gửi lên server
        for (const item of localCart.items) {
          await cartService.addToCart(item.product.id, item.quantity);
        }

        // Xóa giỏ hàng local sau khi đồng bộ thành công
        localCartService.clearLocalCart();
      }
    } catch (error) {
      console.error('Error syncing cart with server:', error);
      throw new Error('Không thể đồng bộ giỏ hàng. Vui lòng thử lại.');
    }
  },

  // 🟢 8. Lấy tổng số lượng sản phẩm trong giỏ hàng
  getCartItemCount: () => {
    const cart = localCartService.getLocalCart();
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  }
};

// 🧩 Xuất mặc định để các component khác có thể import sử dụng
export default localCartService;
