// 🟢 Import các thư viện và component cần thiết
import React from 'react';                 // Thư viện React để định nghĩa component
import { Row, Col } from 'react-bootstrap'; // Row và Col là hệ thống lưới (grid) của Bootstrap
import ProductCard from './ProductCard';    // Component con hiển thị chi tiết từng sản phẩm

// 🟣 Định nghĩa component ProductList, nhận prop "products"
const ProductList = ({ products }) => {

  // 🟠 Kiểm tra nếu danh sách sản phẩm rỗng hoặc không tồn tại
  if (!products || products.length === 0) {
    // Hiển thị thông báo "Không có sản phẩm" ở giữa trang
    return <p className="text-center my-4">No products found.</p>;
  }

  // 🟢 Nếu có sản phẩm thì render danh sách theo dạng lưới (grid)
  return (
    // Row: tạo một hàng (Bootstrap grid)
    // xs={1}: trên màn hình nhỏ hiển thị 1 cột
    // md={2}: trên màn hình trung bình hiển thị 2 cột
    // lg={3}: trên màn hình lớn hiển thị 3 cột
    // g-4: tạo khoảng cách (gap) giữa các cột là 4 đơn vị Bootstrap
    <Row xs={1} md={2} lg={3} className="g-4">

      {/* Duyệt qua mảng "products" và hiển thị từng sản phẩm */}
      {products.map((product) => (
        // Col: mỗi sản phẩm chiếm 1 cột trong hàng
        <Col key={product.id}> {/* key giúp React nhận biết các phần tử duy nhất */}
          {/* Gọi component ProductCard để hiển thị thông tin sản phẩm */}
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
};

// 🟣 Xuất component để có thể import ở nơi khác (ví dụ trang Home, Category,...)
export default ProductList;
