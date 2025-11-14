import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import { ROUTES } from "../../utils/constants";
import {
  FaUsers,
  FaBox,
  FaTags,
  FaShoppingCart,
  FaUserShield,
} from "react-icons/fa";

const AdminDashboard = () => {
  const cards = [
    {
      title: "Quản lý Users",
      text: "Xem, thêm, sửa, xóa người dùng và admin.",
      icon: <FaUsers size={45} className="text-primary mb-3" />,
      color: "primary",
      to: ROUTES.USERS,
    },
    {
      title: "Quản lý Sản phẩm",
      text: "Thêm, sửa, xóa sản phẩm và quản lý kho.",
      icon: <FaBox size={45} className="text-success mb-3" />,
      color: "success",
      to: "/admin/products",
    },
    {
      title: "Quản lý Categories",
      text: "Thêm, sửa, xóa danh mục sản phẩm.",
      icon: <FaTags size={45} className="text-warning mb-3" />,
      color: "warning",
      to: "/admin/categories",
    },
    {
      title: "Quản lý Orders",
      text: "Xem và quản lý đơn hàng của khách hàng.",
      icon: <FaShoppingCart size={45} className="text-info mb-3" />,
      color: "info",
      to: ROUTES.ORDERS,
    },
    {
      title: "Thêm Admin",
      text: "Tạo tài khoản admin mới cho hệ thống.",
      icon: <FaUserShield size={45} className="text-danger mb-3" />,
      color: "danger",
      to: ROUTES.REGISTER_ADMIN,
    },
  ];

  return (
    <Layout>
      <div
        style={{
          background: "linear-gradient(135deg, #f8f9fa, #e9f2ff)",
          minHeight: "100vh",
          paddingTop: "60px",
          paddingBottom: "40px",
        }}
      >
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold text-dark mb-2">
              📚 Quản trị hệ thống Book Store
            </h2>
            <p className="text-muted">
              Trang điều khiển trung tâm giúp bạn quản lý mọi thứ dễ dàng.
            </p>
          </div>

          <Row className="g-4 justify-content-center">
            {cards.map((card, index) => (
              <Col key={index} md={5} lg={4}>
                <Card
                  className="h-100 shadow-lg border-0 hover-card text-center p-3"
                  style={{
                    borderRadius: "18px",
                    transition: "all 0.3s ease",
                  }}
                >
                  <Card.Body>
                    <div
                      className="d-flex flex-column align-items-center justify-content-center"
                      style={{ minHeight: "160px" }}
                    >
                      {card.icon}
                      <Card.Title className="fw-semibold fs-5 mb-2">
                        {card.title}
                      </Card.Title>
                      <Card.Text className="text-muted mb-4">
                        {card.text}
                      </Card.Text>
                      <Button
                        as={Link}
                        to={card.to}
                        variant={card.color}
                        className="px-4 fw-semibold rounded-pill"
                      >
                        {card.title}
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      <style>{`
        .hover-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        .hover-card .btn:hover {
          opacity: 0.9;
          transform: scale(1.03);
          transition: 0.2s;
        }
      `}</style>
    </Layout>
  );
};

export default AdminDashboard;
