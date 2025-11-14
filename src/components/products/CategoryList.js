// ✅ Import React để có thể viết component JSX
import React from 'react';

// ✅ Import ListGroup từ React-Bootstrap
// ListGroup: giúp hiển thị danh sách các item có thể click (giống menu hoặc list chọn)
import { ListGroup } from 'react-bootstrap';


// ✅ Định nghĩa component CategoryList
// Nhận 3 props:
// 1️⃣ categories — danh sách danh mục (mảng các object { id, name })
// 2️⃣ activeCategory — id của danh mục hiện đang được chọn (để tô màu active)
// 3️⃣ onSelectCategory — hàm callback gọi khi người dùng chọn 1 danh mục
const CategoryList = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    // ✅ Khung chứa danh sách category (thường nằm bên trái trang)
    <div className="category-container mb-4">
      {/* Tiêu đề danh mục */}
      <h5 className="category-title mb-3">Categories</h5>

      {/* ✅ Danh sách các item category */}
      <ListGroup className="category-list">

        {/* 🔹 Mục đầu tiên là "All Products" — hiển thị tất cả sản phẩm */}
        <ListGroup.Item 
          action                      // Cho phép click được
          active={!activeCategory}     // Active khi chưa chọn danh mục cụ thể nào
          onClick={() => onSelectCategory(null)}  // Khi click gọi callback với giá trị null (tức là tất cả)
          className="category-item"    // CSS class tùy chỉnh
        >
          <span className="category-icon">🏠</span>
          All Products
        </ListGroup.Item>

        {/* 🔹 Lặp qua mảng categories để hiển thị từng danh mục */}
        {categories.map((category) => (
          <ListGroup.Item
            key={category.id}               // Khóa duy nhất (bắt buộc trong React khi render list)
            action                          // Cho phép click được
            active={activeCategory === category.id}  // Tô sáng khi đang chọn danh mục này
            onClick={() => onSelectCategory(category.id)} // Khi click: gọi callback với id danh mục
            className="category-item"        // Class CSS riêng
          >
            {/* Icon hộp 📦 cho danh mục */}
            <span className="category-icon">📦</span>
            {/* Tên danh mục (vd: “Billiard Cues”, “Tables”, …) */}
            {category.name}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};


// ✅ Xuất component để file khác có thể import sử dụng
export default CategoryList;
