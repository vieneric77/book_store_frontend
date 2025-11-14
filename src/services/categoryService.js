import api from './api';


const categoryService = {
  // 🟢 Lấy tất cả danh mục từ server
  getAllCategories: async () => {
    try {
      // Gọi API GET /api/categories
      const response = await api.get('/api/categories');
      return response.data; // Trả về danh sách danh mục
    } catch (error) {
      // Ghi log lỗi chi tiết để debug
      console.error('Error fetching categories from API:', error);

      if (error.response) {
        // ✅ Lỗi có phản hồi từ server (vd: 404, 500,…)
        console.error('Server responded with:', error.response.status, error.response.data);
        throw new Error(error.response.data.message || 'Lỗi server');
      } else if (error.request) {
        // ⚠️ Request đã gửi đi nhưng không nhận được phản hồi
        console.error('No response received:', error.request);
        throw new Error('Không nhận được phản hồi từ server');
      } else {
        // ❌ Lỗi xảy ra khi setup request
        console.error('Error setting up request:', error.message);
        throw new Error('Lỗi kết nối');
      }
    }
  },

  // 🟢 Lấy chi tiết 1 danh mục theo ID
  getCategoryById: async (id) => {
    try {
      const response = await api.get(`/api/categories/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching category ${id} from API:`, error);

      // Nếu server trả về 404 → danh mục không tồn tại
      if (error.response && error.response.status === 404) {
        throw new Error('Danh mục không tồn tại.');
      }

      // Lỗi khác (mạng, server,…)
      throw new Error('Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng và thử lại.');
    }
  },

  // 🟢 Tạo mới một danh mục
  createCategory: async (categoryData) => {
    try {
      // POST /api/categories  với dữ liệu danh mục
      const response = await api.post('/api/categories', categoryData);
      return response.data;
    } catch (error) {
      console.error('Error creating category:', error);
      // Cho phép component gọi hàm này bắt lỗi cụ thể
      throw error;
    }
  },

  // 🟢 Cập nhật danh mục theo ID
  updateCategory: async (id, categoryData) => {
    try {
      const response = await api.put(`/api/categories/${id}`, categoryData);
      return response.data;
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  },

  // 🟢 Xóa danh mục theo ID
  deleteCategory: async (id) => {
    try {
      const response = await api.delete(`/api/categories/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  }
};

// Xuất đối tượng categoryService để dùng ở nơi khác
export default categoryService;
