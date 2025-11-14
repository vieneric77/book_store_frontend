import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import Loading from "../../components/common/Loading";
import { useCart } from "../../contexts/CartContext";
import authService from "../../services/authService";
import "../../styles/cart.css";
import { FaTrashAlt, FaShoppingCart } from "react-icons/fa";

const CartPage = () => {
  const { cart, loading, error, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();

  const handleRemoveItem = async (item) => {
    if (window.confirm("Xóa sản phẩm này khỏi giỏ hàng?")) {
      await removeFromCart(item.id);
    }
  };

  const handleClearCart = async () => {
    if (window.confirm("Xóa toàn bộ giỏ hàng?")) {
      await clearCart();
    }
  };

  const handleCheckout = () => navigate("/checkout");

  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);

  if (loading) return <Layout><Loading /></Layout>;

  return (
    <Layout>
      <div className="cart-page">

        {/* HEADER */}
        <div className="cart-header">
          <h1><FaShoppingCart className="me-2" /> Giỏ hàng của bạn</h1>

          <Link to="/products" className="btn-outline">
            Tiếp tục mua sắm
          </Link>
        </div>

        {/* ERROR */}
        {error && <div className="alert-danger">{error}</div>}

        {/* EMPTY */}
        {(!cart.items || cart.items.length === 0) ? (
          <div className="empty-cart">
            <h3>🛒 Giỏ hàng trống</h3>
            <Link to="/products" className="btn-primary">
              Bắt đầu mua sắm
            </Link>
          </div>
        ) : (
          <div className="cart-grid">

            {/* LEFT LIST */}
            <div className="cart-left">
              {cart.items.map((item) => (
                <div key={item.id} className="cart-item-card">

                  <div className="cart-item-content">

                    <img
                      src={item.imageUrl || "/placeholder-image.jpg"}
                      alt={item.name}
                      className="cart-item-img"
                    />

                    <div className="cart-item-info">
                      <h5>{item.name}</h5>
                      {item.brand && <p className="brand">{item.brand}</p>}
                      <p className="price">{formatPrice(item.price)}</p>
                    </div>

                    <div className="cart-item-actions">
                      <p className="total">{formatPrice(item.price * item.quantity)}</p>

                      <button className="btn-delete" onClick={() => handleRemoveItem(item)}>
                        <FaTrashAlt /> Xóa
                      </button>
                    </div>

                  </div>
                </div>
              ))}

              <div className="text-end">
                <button className="btn-delete-all" onClick={handleClearCart}>
                  Xóa tất cả sản phẩm
                </button>
              </div>
            </div>

            {/* RIGHT SUMMARY */}
            <div className="cart-right">
              <div className="order-summary">
                <h3>Tóm tắt đơn hàng</h3>

                <div className="summary-row">
                  <span>Số lượng sản phẩm:</span>
                  <span className="badge">
                    {cart.items.reduce((t, i) => t + i.quantity, 0)}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Tạm tính:</span>
                  <span>{formatPrice(cart.items.reduce((t, i) => t + i.price * i.quantity, 0))}</span>
                </div>

                <div className="summary-row">
                  <span>Phí vận chuyển:</span>
                  <span className="green">Miễn phí</span>
                </div>

                <hr />

                <div className="summary-total">
                  <strong>Tổng cộng:</strong>
                  <strong className="summary-price">
                    {formatPrice(cart.items.reduce((t, i) => t + i.price * i.quantity, 0))}
                  </strong>
                </div>

                {!isAuthenticated && (
                  <div className="alert-info">Bạn cần đăng nhập để thanh toán.</div>
                )}

                <button className="btn-primary full" onClick={handleCheckout}>
                  Thanh toán ngay
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </Layout>
  );
};

export default CartPage;
