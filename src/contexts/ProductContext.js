// Import React và các hook cần thiết
import React, { createContext, useState, useContext, useEffect } from 'react';

// Import các service dùng để gọi API lấy dữ liệu category và product
import categoryService from '../services/categoryService';
import productService from '../services/productService';

// 🔹 1. Tạo Context
// ProductContext là nơi chia sẻ dữ liệu chung cho nhiều component con
const ProductContext = createContext();

// 🔹 2. Tạo custom hook để dễ dàng sử dụng context ở nơi khác
// Khi component nào muốn dùng context này, chỉ cần gọi useProduct()
export const useProduct = () => useContext(ProductContext);

// 🔹 3. Tạo component Provider (bao bọc toàn bộ app hoặc phần cần dùng)
export const ProductProvider = ({ children }) => {
  // Khai báo state quản lý danh mục, sản phẩm, trạng thái loading và lỗi
  const [categories, setCategories] = useState([]); // Lưu danh mục
  const [products, setProducts] = useState([]);     // Lưu danh sách sản phẩm
  const [loading, setLoading] = useState(true);     // Trạng thái đang tải dữ liệu
  const [error, setError] = useState('');           // Thông báo lỗi (nếu có)

  // 🔹 4. useEffect - chạy khi component mount (lần đầu tiên)
  // Dùng để gọi API lấy dữ liệu từ categoryService và productService
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);     // Bật trạng thái đang tải
        setError('');         // Xóa lỗi cũ (nếu có)
        
        // Gọi song song 2 API: lấy danh mục & sản phẩm
        const [categoriesData, productsData] = await Promise.all([
          categoryService.getAllCategories(),
          productService.getAllProducts()
        ]);

        // Lưu dữ liệu nhận được vào state
        setCategories(categoriesData);
        setProducts(productsData);
      } catch (err) {
        // Nếu lỗi, hiển thị thông báo và ghi log ra console
        setError(err.message || 'Không thể tải dữ liệu. Vui lòng thử lại.');
        console.error('Error fetching data:', err);
      } finally {
        // Dù thành công hay thất bại cũng tắt trạng thái loading
        setLoading(false);
      }
    };

    fetchData(); // Gọi hàm khi component được mount
  }, []); // [] đảm bảo chỉ chạy 1 lần khi load component

  // 🔹 5. Hàm lấy sản phẩm theo danh mục (categoryId)
  const getProductsByCategory = async (categoryId) => {
    try {
      // Nếu không có ID danh mục → trả về toàn bộ sản phẩm
      if (!categoryId) {
        return products;
      }

      // Tìm danh mục được chọn trong danh sách categories
      const selectedCat = categories.find(c => c.id === categoryId);

      // Nếu danh mục có chứa danh sách productIds thì lấy từng sản phẩm
      if (selectedCat?.productIds?.length > 0) {
        return await Promise.all(
          selectedCat.productIds.map(id => productService.getProductById(id))
        );
      }

      // Nếu danh mục không có sản phẩm → trả về mảng rỗng
      return [];
    } catch (err) {
      console.error('Error getting products by category:', err);
      throw new Error('Không thể tải sản phẩm theo danh mục.');
    }
  };

  // 🔹 6. Hàm refreshData — tải lại dữ liệu thủ công
  const refreshData = async () => {
    try {
      setLoading(true);
      // Gọi lại 2 API song song để cập nhật dữ liệu mới
      const [categoriesData, productsData] = await Promise.all([
        categoryService.getAllCategories(),
        productService.getAllProducts()
      ]);

      // Cập nhật lại state
      setCategories(categoriesData);
      setProducts(productsData);
    } catch (err) {
      console.error('Error refreshing data:', err);
      throw new Error('Không thể làm mới dữ liệu.');
    } finally {
      setLoading(false);
    }
  };

  // 🔹 7. Gom tất cả dữ liệu và hàm lại thành object value để truyền cho context
  const value = {
    categories,           // Danh mục
    products,             // Sản phẩm
    loading,              // Trạng thái tải
    error,                // Lỗi (nếu có)
    getProductsByCategory, // Hàm lấy sản phẩm theo danh mục
    refreshData            // Hàm tải lại toàn bộ dữ liệu
  };

  // 🔹 8. Trả về Provider bao quanh các component con
  // Mọi component bên trong có thể truy cập dữ liệu thông qua useProduct()
  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};
