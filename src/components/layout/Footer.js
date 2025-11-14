import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok, FaTwitter, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer bg-light text-dark mt-5 pt-5 border-top">
      <Container>
        <Row className="mb-5">
          {/* Cột 1: Logo & mô tả */}
          <Col md={3} sm={6} className="mb-4">
            <h4 className="fw-bold text-primary mb-3">Book Store</h4>
            <p className="small text-muted">
              Nền tảng mua sách trực tuyến hàng đầu, mang đến hàng nghìn tựa sách
              phong phú – từ tri thức, giải trí đến kỹ năng sống.  
              <br /> Giao hàng nhanh – Giá tốt mỗi ngày!
            </p>
          </Col>

          {/* Cột 2: Về chúng tôi */}
          <Col md={3} sm={6} className="mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Về chúng tôi</h6>
            <ul className="list-unstyled small">
              <li><a href="/" className="text-decoration-none text-dark">Giới thiệu Book Store</a></li>
              <li><a href="/" className="text-decoration-none text-dark">Tin tức & Sự kiện</a></li>
              <li><a href="/" className="text-decoration-none text-dark">Tuyển dụng</a></li>
              <li><a href="/" className="text-decoration-none text-dark">Liên hệ hợp tác</a></li>
            </ul>
          </Col>

          {/* Cột 3: Hỗ trợ khách hàng */}
          <Col md={3} sm={6} className="mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Hỗ trợ khách hàng</h6>
            <ul className="list-unstyled small">
              <li><a href="/" className="text-decoration-none text-dark">Hướng dẫn đặt hàng</a></li>
              <li><a href="/" className="text-decoration-none text-dark">Chính sách bảo hành</a></li>
              <li><a href="/" className="text-decoration-none text-dark">Chính sách đổi trả</a></li>
              <li><a href="/" className="text-decoration-none text-dark">Câu hỏi thường gặp</a></li>
              <li><a href="/" className="text-decoration-none text-dark">Phương thức thanh toán</a></li>
            </ul>
          </Col>

          {/* Cột 4: Liên hệ & Mạng xã hội */}
          <Col md={3} sm={6}>
            <h6 className="fw-bold text-uppercase mb-3">Liên hệ</h6>
            <ul className="list-unstyled small text-muted">
              <li><FaEnvelope className="me-2 text-primary" /> support@bookstore.vn</li>
              <li><FaPhoneAlt className="me-2 text-primary" /> Hotline: 1900 8866</li>
              <li><FaMapMarkerAlt className="me-2 text-primary" /> 45 Nguyễn Huệ, Q.1, TP.HCM</li>
            </ul>

            <div className="d-flex gap-3 fs-5 mt-3">
              <a href="https://facebook.com" className="text-dark"><FaFacebookF /></a>
              <a href="https://instagram.com" className="text-dark"><FaInstagram /></a>
              <a href="https://youtube.com" className="text-dark"><FaYoutube /></a>
              <a href="https://tiktok.com" className="text-dark"><FaTiktok /></a>
              <a href="https://twitter.com" className="text-dark"><FaTwitter /></a>
            </div>
          </Col>
        </Row>

        <hr className="footer-divider" />

        {/* Dòng bản quyền & liên kết phụ */}
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start small text-muted">
            © {new Date().getFullYear()} <strong>Book Store</strong>.  
            All rights reserved.
          </Col>
          <Col md={6} className="text-center text-md-end small">
            <a href="/" className="text-decoration-none text-dark me-3">Điều khoản sử dụng</a>
            <a href="/" className="text-decoration-none text-dark">Chính sách bảo mật</a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
