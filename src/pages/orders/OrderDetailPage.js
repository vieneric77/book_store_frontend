import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { format } from "date-fns";
import Layout from "../../components/layout/Layout";
import orderService from "../../services/orderService";
import Loading from "../../components/common/Loading";
import ErrorMessage from "../../components/common/ErrorMessage";
import "../../styles/OrderDetailPage.css";

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const data = await orderService.getOrderById(id);
        setOrder(data);
      } catch (err) {
        console.error("Error fetching order:", err);
        setError("Không thể tải đơn hàng. Vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading)
    return (
      <Layout>
        <Loading />
      </Layout>
    );
  if (error)
    return (
      <Layout>
        <ErrorMessage message={error} />
      </Layout>
    );
  if (!order)
    return (
      <Layout>
        <ErrorMessage message="Không tìm thấy đơn hàng." />
      </Layout>
    );

  return (
    <Layout>
      <div className="order-detail-container">
        <div className="order-header">
          <h1>📦 Chi tiết đơn hàng</h1>
          <Link to="/orders" className="btn-back">
            ← Quay lại danh sách
          </Link>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Đơn hàng #{order.id}</h3>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-block">
                <h4>👤 Thông tin khách hàng</h4>
                <p>
                  <strong>Tên:</strong> {order.customerName}
                </p>
                <p>
                  <strong>Địa chỉ:</strong> {order.shippingAddress}
                </p>
              </div>

              <div className="info-block">
                <h4>🕓 Thông tin đơn hàng</h4>
                <p>
                  <strong>Ngày đặt:</strong>{" "}
                  {order.orderDate
                    ? format(new Date(order.orderDate), "dd/MM/yyyy")
                    : "N/A"}
                </p>
                <p>
                  <strong>Số lượng:</strong> {order.quantity}
                </p>
              </div>
            </div>
          </div>
        </div>

        {order.product && (
          <div className="card product-card">
            <div className="card-header">
              <h3>🛍️ Sản phẩm</h3>
            </div>
            <div className="card-body product-grid">
              <div className="product-info">
                <h4>{order.product.nameProduct}</h4>
                <p className="brand">{order.product.brand}</p>
                <p className="desc">{order.product.descriptionProduct}</p>
              </div>
              <div className="product-price">
                <p className="price">
                  Giá:{" "}
                  <span>
                    {order.product.priceProduct.toLocaleString()} đ
                  </span>
                </p>
                <p className="total">
                  Tổng cộng:{" "}
                  <strong>
                    {(order.product.priceProduct * order.quantity).toLocaleString()} đ
                  </strong>
                </p>
                <Link
                  to={`/products/${order.product.id}`}
                  className="btn-view-product"
                >
                  Xem sản phẩm
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default OrderDetailPage;
