import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Card, Badge, Button } from 'react-bootstrap';
import Layout from '../../components/layout/Layout';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import OrderForm from '../../components/orders/OrderForm';
import AddToCartButton from '../../components/cart/AddToCartButton';
import productService from '../../services/productService';
import authService from '../../services/authService';
import { ROUTES } from '../../utils/constants';
import '../../styles/ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isAuthenticated = authService.isAuthenticated();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Không thể tải thông tin sản phẩm.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleOrderPlaced = () => {
    productService.getProductById(id).then(setProduct).catch(() => {});
  };

  const handleLoginRedirect = () => {
    navigate(ROUTES.LOGIN, { state: { from: `/products/${id}` } });
  };

  if (loading) return <Layout><Loading /></Layout>;
  if (error) return <Layout><ErrorMessage message={error} /></Layout>;
  if (!product) return <Layout><ErrorMessage message="Product not found" /></Layout>;

  return (
    <Layout>
      <div className="mb-4">
        <Button variant="outline-secondary" onClick={() => navigate(-1)}>
          <i className="bi bi-arrow-left"></i> Quay lại
        </Button>
      </div>

      <Card className="detail-card shadow-sm mb-4">
        <Row className="g-0">
          <Col md={5} className="p-4 d-flex align-items-center justify-content-center">
            <div className="detail-img-wrapper">
              <img
                src={product.imageUrl || product.image}
                alt={product.nameProduct}
                className="detail-img"
              />
            </div>
          </Col>

          <Col md={7}>
            <Card.Body className="p-4">
              <Badge className="detail-category">
                {product.category?.name || 'Uncategorized'}
              </Badge>

              <h2 className="detail-title">{product.nameProduct}</h2>
              <h5 className="detail-brand">{product.brand}</h5>

              <div className="d-flex align-items-center mt-3 mb-4">
                <h3 className="detail-price me-3">{formatPrice(product.priceProduct)}</h3>

                <Badge bg={product.quantity > 0 ? 'success' : 'danger'} className="me-2">
                  {product.quantity > 0 ? 'Còn hàng' : 'Hết hàng'}
                </Badge>

                {product.quantity > 0 && (
                  <span className="text-muted">{product.quantity} sản phẩm</span>
                )}
              </div>

              <div className="mb-4">
                <h5 className="detail-section">Mô tả</h5>
                <p className="detail-description">
                  {product.descriptionProduct || 'Không có mô tả.'}
                </p>
              </div>

              <div className="d-flex">
                <AddToCartButton
                  product={product}
                  quantity={1}
                  variant="primary"
                  size="lg"
                  className="me-3"
                />

                {!isAuthenticated && (
                  <Button variant="outline-primary" size="lg" onClick={handleLoginRedirect}>
                    Đăng nhập để mua
                  </Button>
                )}
              </div>
            </Card.Body>
          </Col>
        </Row>
      </Card>

      {isAuthenticated && (
        <div className="order-form-container mb-4">
          <OrderForm product={product} onOrderPlaced={handleOrderPlaced} />
        </div>
      )}
    </Layout>
  );
};

export default ProductDetailPage;
