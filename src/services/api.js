import axios from 'axios';

const API_URL = '';

// ✅ Tạo một "axios instance" — đây là phiên bản cấu hình sẵn để dùng cho toàn bộ project
const api = axios.create({
  baseURL: API_URL, // Mọi request sẽ tự động nối với URL này ở đầu
  headers: {
    'Content-Type': 'application/json', // Dữ liệu gửi lên server theo định dạng JSON
  },
  withCredentials: true, // Cho phép gửi cookie, token, session kèm theo (nếu backend yêu cầu)
});


// ✅ INTERCEPTOR CHO RESPONSE
// Interceptor giúp “bắt” và xử lý dữ liệu ngay khi nhận phản hồi từ server
api.interceptors.response.use(
  // ⬅️ Nếu phản hồi thành công → trả về bình thường
  response => response,

  // ⛔ Nếu phản hồi bị lỗi → log chi tiết để dễ debug
  error => {
    if (error.response) {
      console.log('Full response error:', {
        status: error.response.status,      // Mã lỗi HTTP (vd: 400, 401, 404, 500)
        headers: error.response.headers,    // Header phản hồi từ server
        data: error.response.data,          // Dữ liệu (message lỗi hoặc thông tin trả về)
        config: {                           // Cấu hình request ban đầu
          url: error.config.url,            // URL đã gọi
          method: error.config.method,      // Phương thức HTTP (GET, POST,...)
          headers: error.config.headers,    // Header khi gửi
          data: error.config.data           // Dữ liệu body đã gửi
        }
      });
    }
    // 🚨 Ném lỗi ra ngoài để phần khác của ứng dụng xử lý tiếp (ví dụ hiển thị alert)
    return Promise.reject(error);
  }
);


// ✅ INTERCEPTOR CHO REQUEST
// Interceptor giúp xử lý hoặc thêm thông tin trước khi gửi request lên server
api.interceptors.request.use(
  (config) => {
    // 📦 Lấy token lưu trong localStorage (nếu người dùng đã đăng nhập)
    const token = localStorage.getItem('token');

    // 🔐 Nếu có token → gắn vào header Authorization (chuẩn Bearer Token)
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    // ✅ Trả lại config đã chỉnh sửa để tiếp tục gửi request
    return config;
  },
  (error) => {
    // ❌ Nếu có lỗi trong quá trình cấu hình request → ném lỗi ra ngoài
    return Promise.reject(error);
  }
);


// ✅ Xuất "api" để các file khác có thể import và sử dụng
// Ví dụ: import api from '../api/api';
export default api;
