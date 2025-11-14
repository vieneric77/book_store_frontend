import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import authService from '../../services/authService';
import { ROUTES } from '../../utils/constants';

// Khai báo component AdminRoute (dùng để bảo vệ các route dành riêng cho Admin)
const AdminRoute = () => {
  // useLocation: lấy thông tin về URL hiện tại, ví dụ '/admin/dashboard'
  const location = useLocation();

  // Kiểm tra người dùng đã đăng nhập hay chưa (true/false)
  const isAuthenticated = authService.isAuthenticated();

  // Kiểm tra người dùng có quyền admin hay không (true/false)
  const isAdmin = authService.isAdmin();

  // Nếu người dùng CHƯA đăng nhập
  if (!isAuthenticated) {
    // → Chuyển hướng đến trang LOGIN
    // state={{ from: location.pathname }} dùng để lưu lại URL hiện tại,
    // giúp khi đăng nhập xong có thể quay lại trang ban đầu
    // replace giúp không thêm vào lịch sử (history) của trình duyệt
    return <Navigate to={ROUTES.LOGIN} state={{ from: location.pathname }} replace />;
  }

  // Nếu người dùng đã đăng nhập nhưng KHÔNG phải admin
  if (!isAdmin) {
    // → Chuyển hướng về trang HOME (tránh truy cập trang admin trái phép)
    return <Navigate to={ROUTES.HOME} replace />;
  }

  // Nếu người dùng hợp lệ (đăng nhập và là admin)
  // → Render các route con (ví dụ: Dashboard, ProductList, UserManagement,...)
  return <Outlet />;
};

// Xuất component để có thể import và sử dụng ở nơi khác (App.jsx hoặc Router.jsx)
export default AdminRoute;
