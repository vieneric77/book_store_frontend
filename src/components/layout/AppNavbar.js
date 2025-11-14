import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button, Dropdown } from 'react-bootstrap';
import { ROUTES } from '../../utils/constants';
import authService from '../../services/authService';
import CartIcon from '../cart/CartIcon';
import { FaUserCircle } from 'react-icons/fa';
import { RiAdminFill } from 'react-icons/ri';
import '../../styles/AppNavbar.css';

const AppNavbar = () => {
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();
  const isAdmin = authService.isAdmin();
  const currentUser = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate(ROUTES.HOME);
  };

  return (
    <Navbar expand="lg" className="main-navbar shadow-sm sticky-top">
      <Container>
        <Navbar.Brand as={Link} to={ROUTES.HOME} className="brand-logo fw-bold">
          <span className="brand-icon">📚</span> Book<span className="brand-highlight">Store</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-between">
          <Nav className="nav-links">
            <Nav.Link as={Link} to={ROUTES.HOME} className="nav-item">Trang chủ</Nav.Link>
            <Nav.Link as={Link} to={ROUTES.PRODUCTS} className="nav-item">Sản phẩm</Nav.Link>
            {isAuthenticated && (
              <Nav.Link as={Link} to={ROUTES.ORDERS} className="nav-item">Đơn hàng</Nav.Link>
            )}
            {isAdmin && (
              <>
                <Nav.Link as={Link} to={ROUTES.USERS} className="nav-item">Người dùng</Nav.Link>
                <Nav.Link as={Link} to={ROUTES.ADMIN_DASHBOARD} className="nav-item">
                  <RiAdminFill size={18} /> Quản trị
                </Nav.Link>
              </>
            )}
          </Nav>

          <Nav className="align-items-center gap-3">
            <CartIcon />
            {isAuthenticated ? (
              <Dropdown align="end">
                <Dropdown.Toggle variant="light" id="user-menu" className="user-dropdown">
                  <FaUserCircle className="me-2 text-primary" size={20} />
                  {currentUser?.username}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => navigate(ROUTES.ORDERS)}>Đơn hàng của tôi</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="text-danger">
                    Đăng xuất
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <>
                <Button as={Link} to={ROUTES.LOGIN} variant="outline-primary" className="px-3">
                  Đăng nhập
                </Button>
                <Button as={Link} to={ROUTES.REGISTER} variant="primary" className="px-3">
                  Đăng ký
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
