import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
// service này thường chứa các hàm kiểm tra trạng thái đăng nhập, vai trò, token,...
import authService from '../../services/authService';

// Import danh sách các đường dẫn (ROUTES) đã được định nghĩa sẵn, ví dụ ROUTES.LOGIN, ROUTES.HOME,...
import { ROUTES } from '../../utils/constants';

// Khai báo component ProtectedRoute
// Dùng để bảo vệ các route chỉ dành cho người đã đăng nhập
const ProtectedRoute = () => {
  // useLocation() giúp lấy ra thông tin của đường dẫn hiện tại
  // Ví dụ: nếu người dùng đang ở /profile hoặc /checkout
  const location = useLocation();

  // Kiểm tra xem người dùng đã đăng nhập hay chưa
  // Hàm isAuthenticated() thường kiểm tra có token hoặc thông tin user trong localStorage/sessionStorage
  const isAuthenticated = authService.isAuthenticated();

  // Nếu người dùng CHƯA đăng nhập
  if (!isAuthenticated) {
    // → Chuyển hướng sang trang đăng nhập (ROUTES.LOGIN)
    // state={{ from: location.pathname }} giúp lưu lại đường dẫn hiện tại
    // để sau khi đăng nhập xong, có thể quay lại trang ban đầu
    // replace để không thêm route mới vào lịch sử (tránh back về trang cũ)
    return <Navigate to={ROUTES.LOGIN} state={{ from: location.pathname }} replace />;
  }

  // Nếu người dùng ĐÃ đăng nhập hợp lệ
  // → Cho phép hiển thị nội dung của route con (Outlet)
  // Outlet sẽ render các component bên trong route cha này (ví dụ: Profile, Checkout,...)
  return <Outlet />;
};

// Xuất component để có thể dùng ở nơi khác (App.jsx hoặc Router.jsx)
export default ProtectedRoute;
