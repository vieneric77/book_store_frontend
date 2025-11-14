import React from 'react';
import { Nav, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';


// ✅ Định nghĩa component CartIcon (viết dưới dạng function)
const CartIcon = () => {
  // Gọi custom hook useCart() để truy cập dữ liệu và hàm trong giỏ hàng
  // Lấy ra hàm getCartItemCount (đếm tổng số sản phẩm trong giỏ)
  const { getCartItemCount } = useCart();

  // Gọi hàm getCartItemCount() để lấy giá trị thực tế (ví dụ: 3 sản phẩm)
  const itemCount = getCartItemCount();

  // ✅ JSX trả về giao diện của component
  return (
    // Nav.Link là phần tử điều hướng (link) trong thanh NavBar của React Bootstrap
    // as={Link}: cho phép Nav.Link hoạt động như thẻ <Link> của React Router
    // to="/cart": khi click sẽ điều hướng sang trang /cart
    // className="position-relative": cho phép định vị tuyệt đối (absolute) các phần tử con như Badge
    <Nav.Link as={Link} to="/cart" className="position-relative">
      
      {/* ✅ Icon giỏ hàng (sử dụng Bootstrap Icons, class "bi bi-cart3") */}
      <i className="bi bi-cart3"></i>

      {/* ✅ Dòng chữ “Giỏ hàng” bên cạnh icon */}
      {/* ms-1 (margin-start: 1) tạo khoảng cách nhỏ bên trái icon */}
      <span className="ms-1">Giỏ hàng</span>

      {/* ✅ Kiểm tra nếu số lượng sản phẩm > 0 thì hiển thị badge */}
      {itemCount > 0 && (
        // Badge: hiển thị con số nhỏ bên góc icon
        // bg="danger": màu nền đỏ
        // pill: badge có dạng hình viên thuốc (bo tròn)
        // className: đặt badge ở góc phải trên của icon
        // style: chỉnh font nhỏ lại cho gọn
        <Badge 
          bg="danger" 
          pill 
          className="position-absolute top-0 start-100 translate-middle"
          style={{ fontSize: '0.7rem' }}
        >
          {/* ✅ Nếu số lượng > 99 thì chỉ hiển thị “99+” để tránh tràn */}
          {itemCount > 99 ? '99+' : itemCount}
        </Badge>
      )}
    </Nav.Link>
  );
};


// ✅ Xuất component ra để các file khác có thể import và dùng
export default CartIcon;
