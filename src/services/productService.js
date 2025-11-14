import api from './api';

// 🟦 Khởi tạo đối tượng productService chứa các hàm làm việc với API sản phẩm
const productService = {
  // 🟢 Lấy danh sách tất cả sản phẩm từ API
  getAllProducts: async () => {
    try {
      // Gửi request GET đến endpoint /api/products
      const response = await api.get('/api/products');
      // Trả về dữ liệu nhận được từ server
      return response.data;
    } catch (error) {
      // Nếu có lỗi, ghi log ra console
      console.error('Error fetching products from API:', error);
      // Ném lỗi có thông báo thân thiện
      throw new Error('Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng và thử lại.');
    }
  },

  // 🟢 Lấy thông tin chi tiết của 1 sản phẩm dựa theo ID
  getProductById: async (id) => {
    try {
      // Gửi request GET đến endpoint /api/products/{id}
      const response = await api.get(`/api/products/${id}`);
      // Trả về dữ liệu của sản phẩm
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id} from API:`, error);
      // Nếu server trả 404 -> sản phẩm không tồn tại
      if (error.response && error.response.status === 404) {
        throw new Error('Sản phẩm không tồn tại.');
      }
      // Lỗi khác (mạng, server down, v.v.)
      throw new Error('Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng và thử lại.');
    }
  },

  // 🟢 Lấy danh sách sản phẩm theo danh mục
  getProductsByCategory: async (categoryId) => {
    try {
      // Gửi request GET đến endpoint /products/category/{categoryId}
      const response = await api.get(`/products/category/${categoryId}`);
      // Trả về danh sách sản phẩm thuộc danh mục đó
      return response.data;
    } catch (error) {
      console.error(`Error fetching products for category ${categoryId} from API:`, error);
      // Nếu không tìm thấy sản phẩm trong danh mục
      if (error.response && error.response.status === 404) {
        throw new Error('Không tìm thấy sản phẩm trong danh mục này.');
      }
      // Lỗi khác (mạng, server)
      throw new Error('Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng và thử lại.');
    }
  },

  // 🟢 Tạo mới một sản phẩm (Admin)
  createProduct: async (productData) => {
    try {
      // Gửi request POST đến /api/products với dữ liệu sản phẩm
      const response = await api.post('/api/products', productData);
      // Trả về sản phẩm vừa được tạo
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      // Ném lỗi để xử lý ở nơi gọi
      throw error;
    }
  },

  // 🟢 Cập nhật sản phẩm (Admin)
  updateProduct: async (id, productData) => {
    try {
      // Gửi request PUT đến /api/products/{id} với dữ liệu cập nhật
      const response = await api.put(`/api/products/${id}`, productData);
      // Trả về dữ liệu sản phẩm sau khi cập nhật
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  // 🟢 Xóa sản phẩm theo ID (Admin)
  deleteProduct: async (id) => {
    try {
      // Gửi request DELETE đến /api/products/{id}
      const response = await api.delete(`/api/products/${id}`);
      // Trả về kết quả từ server (thường là thông báo thành công)
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
};

// 🟢 Xuất đối tượng productService để các file khác có thể import và sử dụng
export default productService;
