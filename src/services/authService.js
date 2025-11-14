import api from './api';

// ✅ Tạo một object `authService` chứa các hàm xử lý xác thực người dùng (login, logout, ...)
const authService = {

  // 🟢 Hàm đăng nhập — nhận vào thông tin người dùng (credentials: { username, password })
  login: async (credentials) => {
    try {
      // 📡 Gửi yêu cầu POST đến endpoint backend `/api/auth/login`
      // credentials chứa thông tin đăng nhập người dùng
      const response = await api.post('/api/auth/login', credentials, {
        headers: {
          'Content-Type': 'application/json' // gửi dữ liệu JSON lên server
        }
      });
      
      // ✅ Nếu backend trả về dữ liệu (thành công)
      if (response.data) {
        // 📦 Lưu thông tin người dùng cần thiết (username, email, role)
        const userData = {
          username: response.data.username,
          email: response.data.email,
          role: response.data.role
        };
        
        // 💾 Lưu thông tin người dùng vào localStorage để dùng cho các trang khác
        localStorage.setItem('user', JSON.stringify(userData));
        
        // 🔐 Lấy token JWT từ header Authorization trả về
        const authHeader = response.headers['authorization'];
        if (authHeader && authHeader.startsWith('Bearer ')) {
          // Cắt chuỗi "Bearer " ra để lấy token thực tế
          const token = authHeader.substring(7);
          // Lưu token vào localStorage để dùng cho các request sau
          localStorage.setItem('token', token);
        } else {
          console.warn('No JWT token found in Authorization header');
        }
        
        // ✅ Trả lại thông tin người dùng cho component gọi hàm login
        return userData;
      }
      
      // Nếu không có dữ liệu cụ thể, vẫn trả về phản hồi gốc
      return response.data;

    } catch (error) {
      // 🚨 Nếu có lỗi xảy ra trong quá trình đăng nhập
      console.error('Login error:', error);

      if (error.response) {
        // 📋 Log chi tiết phản hồi lỗi từ server
        console.error('Server response:', error.response.data);
        console.error('Status code:', error.response.status);
        
        // 🧩 Xử lý lỗi cụ thể theo loại
        if (error.response.data && error.response.data.includes('Query did not return a unique result')) {
          // Lỗi tài khoản trùng trong DB
          throw new Error('Tài khoản bị trùng lặp trong hệ thống. Vui lòng liên hệ admin.');
        } else if (error.response.status === 401) {
          // Sai tài khoản hoặc mật khẩu
          throw new Error('Tên đăng nhập hoặc mật khẩu không đúng');
        } else {
          // Các lỗi khác (ví dụ 500)
          throw new Error(error.response.data || 'Đăng nhập thất bại');
        }
      } else if (error.request) {
        // ❌ Không nhận được phản hồi từ server (mất kết nối, timeout, ...)
        throw new Error('Không thể kết nối đến server');
      } else {
        // ❌ Lỗi khi tạo request (ví dụ lỗi axios, lỗi code)
        throw new Error('Đăng nhập thất bại: ' + error.message);
      }
    }
  },
  
  // 🔴 Hàm đăng xuất — xóa toàn bộ thông tin người dùng khỏi localStorage
  logout: () => {
    localStorage.removeItem('user');  // Xóa thông tin người dùng
    localStorage.removeItem('token'); // Xóa token xác thực
  },
  
  // 🟢 Lấy thông tin người dùng hiện tại đang đăng nhập
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      // Parse chuỗi JSON trở lại object
      return JSON.parse(userStr);
    }
    return null;
  },
  
  // 🟣 Kiểm tra người dùng có đang đăng nhập hay không
  isAuthenticated: () => {
    // Nếu có token trong localStorage → đã đăng nhập
    return !!localStorage.getItem('token');
  },
  
  // 🟠 Kiểm tra người dùng có quyền admin hay không
  isAdmin: () => {
    const user = authService.getCurrentUser();
    // Nếu có user và role là ROLE_ADMIN → true
    return user && user.role === 'ROLE_ADMIN';
  }
};

// ✅ Xuất `authService` để sử dụng ở nơi khác (component LoginPage, middleware, v.v.)
export default authService;
