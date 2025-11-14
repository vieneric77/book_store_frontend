import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Form, Button, Card, Alert, Spinner } from "react-bootstrap";
import Layout from "../../components/layout/Layout";
import authService from "../../services/authService";
import { useCart } from "../../contexts/CartContext";
import { ROUTES } from "../../utils/constants";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { syncCartOnLogin } = useCart();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const from = location.state?.from || ROUTES.HOME;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!formData.username || !formData.password)
        throw new Error("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.");

      await authService.login(formData);
      await syncCartOnLogin();
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Đăng nhập thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          minHeight: "calc(100vh - 100px)",
          background: "linear-gradient(120deg, #f5f9ff, #ffffff)",
        }}
      >
        <Card
          className="shadow-sm border-0"
          style={{
            maxWidth: "500px",
            width: "100%",
            borderRadius: "12px",
          }}
        >
          <Card.Header
            className="bg-primary text-white text-center py-3"
            style={{ borderTopLeftRadius: "12px", borderTopRightRadius: "12px" }}
          >
            <h4 className="mb-0 fw-semibold">🔐 Đăng nhập</h4>
          </Card.Header>

          <Card.Body className="p-4">
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Tên đăng nhập</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Nhập tên đăng nhập"
                  className="py-2"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Mật khẩu</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Nhập mật khẩu"
                  className="py-2"
                  required
                />
              </Form.Group>

              <div className="d-grid">
                <Button
                  variant="primary"
                  type="submit"
                  disabled={loading}
                  className="fw-semibold py-2"
                  style={{ borderRadius: "8px" }}
                >
                  {loading ? (
                    <>
                      <Spinner
                        animation="border"
                        size="sm"
                        className="me-2"
                      />{" "}
                      Đang đăng nhập...
                    </>
                  ) : (
                    "Đăng nhập"
                  )}
                </Button>
              </div>
            </Form>

            <div className="text-center mt-3">
              <small className="text-muted">
                Chưa có tài khoản?{" "}
                <Link
                  to={ROUTES.REGISTER}
                  className="fw-semibold text-primary text-decoration-none"
                >
                  Đăng ký ngay
                </Link>
              </small>
            </div>
          </Card.Body>
        </Card>
      </div>
    </Layout>
  );
};

export default LoginPage;
