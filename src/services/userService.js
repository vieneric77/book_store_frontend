import api from './api';

const userService = {
  // ✅ Đăng ký user thường
  register: async (userData) => {
    const requestData = {
      username: userData.username,
      email: userData.email,
      password: userData.password
    };
    const response = await api.post('/api/users/register', requestData);
    return response.data;
  },

  // ✅ Đăng ký admin
  registerAdmin: async (userData) => {
    const response = await api.post('/api/users/register-admin', userData);
    return response.data;
  },

  // ✅ Lấy danh sách user
  getAllUsers: async () => {
    const response = await api.get('/api/users');
    return response.data;
  },

  // ✅ Lấy 1 user theo id
  getUserById: async (id) => {
    const response = await api.get(`/api/users/${id}`);
    return response.data;
  },

  // ✅ Thêm user (chỉ Admin)
  createUser: async (userData) => {
    const response = await api.post('/api/users', userData);
    return response.data;
  },

  // ✅ Cập nhật user
  updateUser: async (id, userData) => {
    const response = await api.put(`/api/users/${id}`, userData);
    return response.data;
  },

  // ✅ Xóa user
  deleteUser: async (id) => {
    await api.delete(`/api/users/${id}`);
  }
};

export default userService;
