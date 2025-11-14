import React, { useState, useEffect } from 'react';
import { Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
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
 
const HomePage = () => {
  const { categories, loading, error, getProductsByCategory } = useProduct();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [featured, setFeatured] = useState([]);
  const [bestSelling, setBestSelling] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Load all products
  useEffect(() => {
    const loadAllProducts = async () => {
      try {
        setLoadingProducts(true);
        const allProducts = await getProductsByCategory(null);
        setProducts(allProducts);
        setFilteredProducts(allProducts);
        const total = allProducts.length;
        setFeatured(allProducts.slice(0, Math.ceil(total * 0.25)));
        setBestSelling(allProducts.slice(Math.ceil(total * 0.25), Math.ceil(total * 0.5)));
        setNewArrivals(allProducts.slice(Math.ceil(total * 0.5), Math.ceil(total * 0.75)));
        setTopRated(allProducts.slice(Math.ceil(total * 0.75)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingProducts(false);
      }
    };
    loadAllProducts();
  }, [getProductsByCategory]);

  // Filter products based on search, brand, price
  useEffect(() => {
    const filtered = products.filter((product) => {
      const term = searchTerm.toLowerCase().trim();
      const brandMatch = brandFilter ? product.brand?.toLowerCase().includes(brandFilter.toLowerCase()) : true;
      const minPriceMatch = minPrice ? product.priceProduct >= parseFloat(minPrice) : true;
      const maxPriceMatch = maxPrice ? product.priceProduct <= parseFloat(maxPrice) : true;
      const searchMatch = term
        ? product.nameProduct?.toLowerCase().includes(term) ||
          product.brand?.toLowerCase().includes(term) ||
          product.descriptionProduct?.toLowerCase().includes(term)
        : true;
      return searchMatch && brandMatch && minPriceMatch && maxPriceMatch;
    });
    setFilteredProducts(filtered);
  }, [searchTerm, brandFilter, minPrice, maxPrice, products]);

  const handleCategorySelect = async (categoryId) => {
    try {
      setSelectedCategory(categoryId);
      setLoadingProducts(true);
      const products = await getProductsByCategory(categoryId);
      setProducts(products);
      setFilteredProducts(products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleSearch = (e) => setSearchTerm(e.target.value);
  const handleBrandFilter = (e) => setBrandFilter(e.target.value);
  const handleMinPrice = (e) => setMinPrice(e.target.value);
  const handleMaxPrice = (e) => setMaxPrice(e.target.value);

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
        {/* Cột trái: Danh mục + tìm kiếm + bộ lọc */}
        <aside className="category-box">
          <h5 className="category-title">🔍 Tìm kiếm sách</h5>
          <div className="search-box mb-3 mx-2">
            <i className="fas fa-search search-icon"></i>
            <input
              type="text"
              placeholder="Nhập tên, mô tả hoặc thương hiệu..."
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>

          <div className="filter-box mb-3 mx-2">
            <h6>Lọc nâng cao</h6>
            <input
              type="text"
              placeholder="Thương hiệu"
              value={brandFilter}
              onChange={handleBrandFilter}
              className="mb-2 form-control"
            />
            <input
              type="number"
              placeholder="Giá tối thiểu"
              value={minPrice}
              onChange={handleMinPrice}
              className="mb-2 form-control"
            />
            <input
              type="number"
              placeholder="Giá tối đa"
              value={maxPrice}
              onChange={handleMaxPrice}
              className="mb-2 form-control"
            />
          </div>

          <div className="category-list">
            <div
              className={`category-item ${selectedCategory === null ? 'active' : ''}`}
              onClick={() => handleCategorySelect(null)}
            >
              <FaBookOpen className="me-2" /> Tất cả sản phẩm
            </div>

            {categories.map((category) => (
              <div
                key={category.id}
                className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => handleCategorySelect(category.id)}
              >
                {getCategoryIcon(category.name)} {category.name}
              </div>
            ))}
          </div>
        </aside>

        {/* Cột phải: Nội dung chính */}
        <main className="right-content">
          {selectedCategory === null && !searchTerm && !brandFilter && !minPrice && !maxPrice ? (
            <>
              {/* Banner và các section cũ giữ nguyên */}
              <section className="banner-slider mb-4 position-relative">
                <Carousel>
                  <Carousel.Item><img className="d-block w-100" src="/images/banner1.jpg" alt="Banner 1" /></Carousel.Item>
                  <Carousel.Item><img className="d-block w-100" src="/images/banner2.jpg" alt="Banner 2" /></Carousel.Item>
                  <Carousel.Item><img className="d-block w-100" src="/images/banner3.jpg" alt="Banner 3" /></Carousel.Item>
                </Carousel>
                <div className="banner-center-btn">
                  <Link to="/products" className="btn">Xem tất cả &raquo;</Link>
                </div>
              </section>

              <section className="book-section mb-4">
                <div className="section-header">
                  <h4 className="fw-bold text-primary">📖 Sách nổi bật</h4>
                  <Link to="/products" className="view-all">Xem tất cả &raquo;</Link>
                </div>
                {loadingProducts ? <Loading /> : <ProductList products={featured.slice(0, 6)} />}
              </section>

              <section className="book-section mb-4">
                <div className="section-header">
                  <h4 className="fw-bold text-danger">🔥 Sách bán chạy</h4>
                  <Link to="/products?sort=popular" className="view-all">Xem tất cả &raquo;</Link>
                </div>
                <ProductList products={bestSelling.slice(0, 6)} />
              </section>

              <section className="book-section mb-4">
                <div className="section-header">
                  <h4 className="fw-bold text-success">🆕 Sách mới ra mắt</h4>
                  <Link to="/products?sort=new" className="view-all">Xem tất cả &raquo;</Link>
                </div>
                <ProductList products={newArrivals.slice(0, 6)} />
              </section>

              <section className="book-section mb-4">
                <div className="section-header">
                  <h4 className="fw-bold text-warning">⭐ Sách đánh giá cao</h4>
                  <Link to="/products?sort=toprated" className="view-all">Xem tất cả &raquo;</Link>
                </div>
                <ProductList products={topRated.slice(0, 6)} />
              </section>

              <section className="news-section mb-5">
                <h4 className="fw-bold text-info mb-4 text-uppercase">📰 Tin tức mới nhất</h4>
                <div className="news-cards d-flex flex-wrap gap-4 justify-content-center">
                  <div className="card shadow-sm border-0" style={{ width: "18rem" }}>
                    <img src="/images/blog1.jpg" className="card-img-top rounded-top" alt="5 cuốn sách hay cho mùa hè" />
                    <div className="card-body">
                      <h5 className="card-title text-dark fw-bold">5 cuốn sách hay cho mùa hè</h5>
                      <p className="card-text text-muted">Tổng hợp những cuốn sách nên đọc trong mùa hè này để thư giãn và mở rộng tri thức.</p>
                    </div>
                  </div>
                  <div className="card shadow-sm border-0" style={{ width: "18rem" }}>
                    <img src="/images/blog2.jpg" className="card-img-top rounded-top" alt="Cẩm nang học tập hiệu quả" />
                    <div className="card-body">
                      <h5 className="card-title text-dark fw-bold">Cẩm nang học tập hiệu quả</h5>
                      <p className="card-text text-muted">Các mẹo nâng cao kỹ năng đọc, ghi nhớ và học tập hiệu quả mỗi ngày.</p>
                    </div>
                  </div>
                  {/* <div className="card shadow-sm border-0" style={{ width: "18rem" }}>
                    <img src="/images/blog3.jpg" className="card-img-top rounded-top" alt="Bí quyết đọc sách nhanh" />
                    <div className="card-body">
                      <h5 className="card-title text-dark fw-bold">Bí quyết đọc sách nhanh mà vẫn nhớ lâu</h5>
                      <p className="card-text text-muted">Chia sẻ kỹ thuật đọc nhanh, ghi chú và tổng hợp thông tin hiệu quả cho người yêu sách.</p>
                    </div>
                  </div> */}
                </div>
              </section>
            </>
          ) : (
            <section className="book-section mb-4">
              <div className="section-header">
                <h4 className="fw-bold text-primary">
                  {searchTerm || brandFilter || minPrice || maxPrice
                    ? `🔍 Kết quả lọc`
                    : `📚 ${categories.find(c => c.id === selectedCategory)?.name || 'Tất cả sản phẩm'}`}
                </h4>
              </div>
              {loadingProducts ? <Loading /> : <ProductList products={filteredProducts} />}
            </section>
          )}
        </main>
      </div>
    </Layout>
  );
};

export default HomePage;
