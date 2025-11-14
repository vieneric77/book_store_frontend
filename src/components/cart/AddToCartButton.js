import React from 'react';
import { Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useCart } from '../../contexts/CartContext';
import authService from '../../services/authService';

const AddToCartButton = ({ product }) => {
  const { addToCart } = useCart();

  const handleAdd = async () => {
    if (!authService.isAuthenticated()) {
      toast.warning('Bạn cần đăng nhập để mua sản phẩm');
      return;
    }

    if (authService.isAdmin()) {
      toast.info('Admin không thể thêm sản phẩm vào giỏ hàng');
      return;
    }

    try {
      await addToCart(product.id, 1);
      toast.success('Đã thêm sản phẩm vào giỏ hàng!');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return <Button onClick={handleAdd}>Thêm vào giỏ</Button>;
};

export default AddToCartButton;


