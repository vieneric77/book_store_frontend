import React from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../../styles/orderList.css"; // nhớ có file CSS này

const OrderList = ({ orders }) => {
  if (!orders || orders.length === 0) {
    return <p className="no-orders">Không có đơn hàng nào.</p>;
  }

  return (
    <div className="order-container">
      <h2 className="order-title">📦 Danh sách đơn hàng</h2>
      <div className="order-table-wrapper">
        <table className="order-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Sản phẩm</th>
              <th>Số lượng</th>
              <th>Ngày đặt</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customerName}</td>
                <td>{order.product?.nameProduct || "N/A"}</td>
                <td>{order.quantity}</td>
                <td>
                  {order.orderDate
                    ? new Date(order.orderDate).toLocaleDateString("vi-VN")
                    : "N/A"}
                </td>
                <td>
                  <Button
                    as={Link}
                    to={`/orders/${order.id}`}
                    variant="info"
                    size="sm"
                    className="btn-view"
                  >
                    Xem chi tiết
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderList;
