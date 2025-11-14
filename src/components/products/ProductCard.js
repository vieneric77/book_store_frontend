import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import AddToCartButton from '../cart/AddToCartButton';
import '../../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const productName = product.nameProduct || product.name;
  const productPrice = product.price || product.priceProduct;
  const productDescription = product.description || product.descriptionProduct;
  const productStock = product.stock || product.quantity;
  const productImage = product.imageUrl || product.image;

  return (
    <Card className="product-card-modern">
      {productImage && (
        <div className="product-img-wrapper">
          <Card.Img
            src={productImage}
            alt={productName}
            className="product-img"
          />
        </div>
      )}

      <div className="product-tag">{product.category?.name || 'Uncategorized'}</div>

      <Card.Body>
        <h5 className="product-name">{productName}</h5>

        <p className="product-short-desc">
          {productDescription && productDescription.length > 100
            ? `${productDescription.substring(0, 100)}...`
            : productDescription}
        </p>

        <div className="product-price-row">
          <span className="price">{formatPrice(productPrice)}</span>
          <Badge
            bg={productStock > 0 ? 'success' : 'danger'}
            className="stock-badge-modern"
          >
            {productStock > 0 ? `Còn ${productStock}` : 'Hết hàng'}
          </Badge>
        </div>
      </Card.Body>

      <Card.Footer className="card-footer-actions">
        <AddToCartButton product={product} quantity={1} size="sm" />

        <Button
          as={Link}
          to={`/products/${product.id}`}
          variant="outline-primary"
          className="btn-view-detail"
        >
          Xem chi tiết
        </Button>
      </Card.Footer>
    </Card>
  );
};

export default ProductCard;
