import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import HomePage from './pages/home/HomePage';
import ProductsPage from './pages/products/ProductsPage';
import { ProductProvider } from './contexts/ProductContext';
import ProductDetailPage from './pages/products/ProductDetailPage';
import CartPage from './pages/cart/CartPage';
import CheckoutPage from './pages/checkout/CheckoutPage';
import OrderConfirmationPage from './pages/checkout/OrderConfirmationPage';
import OrdersPage from './pages/orders/OrdersPage';
import OrderDetailPage from './pages/orders/OrderDetailPage';
import UsersPage from './pages/users/UsersPage';
import UserDetailPage from './pages/users/UserDetailPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import RegisterAdminPage from './pages/auth/RegisterAdminPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import NotFoundPage from './pages/errors/NotFoundPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminRoute from './components/auth/AdminRoute';
import { CartProvider } from './contexts/CartContext';
import { ROUTES } from './utils/constants';
import CartDebug from './debug/CartDebug';
import './App.css';
import './styles/cart.css';
import './styles/checkout.css';

function App() {
  return (
    // 🔹 Router bao quanh toàn bộ ứng dụng để quản lý điều hướng (client-side routing)
    <Router>

      {/* 🔹 ProductProvider: Cung cấp context sản phẩm cho toàn bộ ứng dụng */}
      <ProductProvider>

        {/* 🔹 CartProvider: Cung cấp context giỏ hàng (cart) */}
        <CartProvider>

          {/* 🔹 Container từ react-bootstrap giúp căn lề và bố cục đẹp hơn */}
          <Container fluid className="p-0">
            
            {/* 🧭 Định nghĩa tất cả các route trong ứng dụng */}
            <Routes>

              {/* 🟢 --- PUBLIC ROUTES (ai cũng truy cập được) --- */}
              <Route path={ROUTES.HOME} element={<HomePage />} /> 
              {/* Trang chủ */}

              <Route path={ROUTES.PRODUCTS} element={<ProductsPage />} /> 
              {/* Danh sách sản phẩm */}

              <Route 
                path={ROUTES.PRODUCT_DETAILS.replace(':id', ':id')} 
                element={<ProductDetailPage />} 
              />
              {/* Trang chi tiết sản phẩm theo id */}

              <Route path="/cart" element={<CartPage />} /> 
              {/* Trang giỏ hàng */}

              <Route path="/checkout" element={<CheckoutPage />} /> 
              {/* Trang thanh toán */}

              <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} /> 
              {/* Trang xác nhận đơn hàng sau khi thanh toán thành công */}

              <Route path="/debug/cart" element={<CartDebug />} /> 
              {/* Trang kiểm tra thông tin giỏ hàng (debug dùng nội bộ) */}

              <Route path={ROUTES.LOGIN} element={<LoginPage />} /> 
              {/* Trang đăng nhập */}

              <Route path={ROUTES.REGISTER} element={<RegisterPage />} /> 
              {/* Trang đăng ký người dùng thường */}


              {/* 🔒 --- PROTECTED ROUTES (chỉ người dùng đăng nhập mới truy cập được) --- */}
              <Route element={<ProtectedRoute />}>
                <Route path={ROUTES.ORDERS} element={<OrdersPage />} />
                {/* Trang danh sách đơn hàng của người dùng */}

                <Route 
                  path={ROUTES.ORDER_DETAILS.replace(':id', ':id')} 
                  element={<OrderDetailPage />} 
                />
                {/* Trang chi tiết đơn hàng */}
              </Route>


              {/* 🛠️ --- ADMIN ROUTES (chỉ ADMIN có quyền truy cập) --- */}
              <Route element={<AdminRoute />}>
                <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboard />} />
                {/* Trang tổng quan dành cho admin */}

                <Route path="/admin/products" element={<AdminProducts />} />
                {/* Trang quản lý sản phẩm */}

                <Route path="/admin/categories" element={<AdminCategories />} />
                {/* Trang quản lý danh mục */}

                <Route path={ROUTES.USERS} element={<UsersPage />} />
                {/* Trang danh sách người dùng */}

                <Route 
                  path={ROUTES.USER_DETAILS.replace(':id', ':id')} 
                  element={<UserDetailPage />} 
                />
                {/* Trang chi tiết người dùng */}

                <Route path={ROUTES.REGISTER_ADMIN} element={<RegisterAdminPage />} />
                {/* Trang đăng ký tài khoản admin */}
              </Route>


              {/* ⚠️ --- ERROR ROUTES (khi không tìm thấy trang) --- */}
              <Route path="/404" element={<NotFoundPage />} />
              {/* Trang lỗi 404 */}

              <Route path="*" element={<Navigate to="/404" replace />} />
              {/* Bất kỳ URL nào không khớp sẽ điều hướng về trang 404 */}
            </Routes>
          </Container>

          {/* 🔔 ToastContainer: Hiển thị các thông báo (toast) */}
          <ToastContainer
            position="top-right"      // Hiển thị góc trên bên phải
            autoClose={3000}          // Tự động đóng sau 3 giây
            hideProgressBar={false}   // Hiện thanh tiến trình
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />

        </CartProvider>
      </ProductProvider>
    </Router>
  );
}

export default App;

