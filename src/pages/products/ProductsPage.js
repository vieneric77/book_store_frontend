import React, { useState, useEffect } from 'react';
import {
  FaBookOpen, FaChild, FaFeatherAlt, FaChartLine, FaFlask, FaBrain,
  FaLandmark, FaPalette, FaLaptopCode, FaGlobe, FaUtensils,
  FaMapMarkedAlt, FaHeartbeat, FaTheaterMasks, FaSearch
} from 'react-icons/fa';
import Layout from '../../components/layout/Layout';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import ProductList from '../../components/products/ProductList';
import { useProduct } from '../../contexts/ProductContext';
import '../../styles/HomePage.css';

const ProductsPage = () => {
  const { categories, loading, error, getProductsByCategory } = useProduct();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loadingProducts, setLoadingProducts] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoadingProducts(true);
        const initialProducts = await getProductsByCategory(null);
        setFilteredProducts(initialProducts);
      } catch (err) {
        console.error('Error loading initial products:', err);
      } finally {
        setLoadingProducts(false);
      }
    };
    loadProducts();
  }, [getProductsByCategory]);

  const handleCategorySelect = async (categoryId) => {
    try {
      setSelectedCategory(categoryId);
      setLoadingProducts(true);
      const products = await getProductsByCategory(categoryId);
      setFilteredProducts(products);
    } catch (err) {
      console.error('Error selecting category:', err);
      setFilteredProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  const getCategoryIcon = (name) => {
    switch (name) {
      case 'Thiếu nhi': return <FaChild className="me-2" />;
      case 'Văn học': return <FaFeatherAlt className="me-2" />;
      case 'Kinh tế': return <FaChartLine className="me-2" />;
      case 'Khoa học': return <FaFlask className="me-2" />;
      case 'Tâm lý - Kỹ năng sống': return <FaBrain className="me-2" />;
      case 'Lịch sử': return <FaLandmark className="me-2" />;
      case 'Nghệ thuật': return <FaPalette className="me-2" />;
      case 'Công nghệ - IT': return <FaLaptopCode className="me-2" />;
      case 'Sách ngoại ngữ': return <FaGlobe className="me-2" />;
      case 'Sách nấu ăn': return <FaUtensils className="me-2" />;
      case 'Sách du lịch': return <FaMapMarkedAlt className="me-2" />;
      case 'Sách sức khỏe - thể thao': return <FaHeartbeat className="me-2" />;
      case 'Truyện tranh': return <FaTheaterMasks className="me-2" />;
      case 'Truyện trinh thám': return <FaSearch className="me-2" />;
      default: return <FaBookOpen className="me-2" />;
    }
  };

  if (loading) return <Layout><Loading /></Layout>;
  if (error) return <Layout><ErrorMessage message={error} /></Layout>;

  return (
    <Layout>
      <div className="home-layout">
        <aside className="category-box">
          <h5 className="category-title">📚 Danh mục sách</h5>
          <div className="category-list">
            <div
              className={`category-item ${selectedCategory === null ? 'active' : ''}`}
              onClick={() => handleCategorySelect(null)}
            >
              <FaBookOpen className="me-2" /> Tất cả sản phẩm
            </div>
            {categories.map(cat => (
              <div
                key={cat.id}
                className={`category-item ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategorySelect(cat.id)}
              >
                {getCategoryIcon(cat.name)} {cat.name}
              </div>
            ))}
          </div>
        </aside>

        <main className="right-content">
          <h2 className="mb-4">
            {selectedCategory
              ? `${categories.find(c => c.id === selectedCategory)?.name || ''}`
              : 'Tất cả sản phẩm'}
          </h2>
          {loadingProducts ? <Loading /> : <ProductList products={filteredProducts} />}
        </main>
      </div>
    </Layout>
  );
};

export default ProductsPage;
