// App.js - Production Version
import React, { useState, useEffect } from 'react';
import CategoryCard from './components/CategoryTabs';
import MenuCard from './components/MenuCard';
import { getAllMenuItems } from './services/menuService';
import { getAllCategories } from './services/CategoryService';
import { getCloudinaryImageUrl } from './utils/cloudinary';
import './App.css';

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [language, setLanguage] = useState('ar');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCategories, setShowCategories] = useState(true);
  
  // Pagination states
  const [currentCategoryPage, setCurrentCategoryPage] = useState(1);
  const [currentMenuPage, setCurrentMenuPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch both menu items and categories
      const [items, cats] = await Promise.all([
        getAllMenuItems(),
        getAllCategories(),
      ]);

      console.log('📊 Fetched Data:');
      console.log('Categories:', cats);
      console.log('Menu Items:', items);

      setMenuItems(items);
      setCategories(cats);

    } catch (err) {
      console.error('❌ Error loading data:', err);
      setError('Failed to load menu. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setShowCategories(false);
    setCurrentMenuPage(1); // Reset to first page when selecting category
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setShowCategories(true);
    setCurrentCategoryPage(1); // Reset to first page when going back
  };

  const filteredItems = selectedCategory 
    ? menuItems.filter(item => item.category === selectedCategory.key)
    : [];

  // Pagination calculations for categories
  const totalCategoryPages = Math.ceil(categories.length / itemsPerPage);
  const indexOfLastCategory = currentCategoryPage * itemsPerPage;
  const indexOfFirstCategory = indexOfLastCategory - itemsPerPage;
  const currentCategories = categories.slice(indexOfFirstCategory, indexOfLastCategory);

  // Pagination calculations for menu items
  const totalMenuPages = Math.ceil(filteredItems.length / itemsPerPage);
  const indexOfLastItem = currentMenuPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentMenuItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

  // Pagination handlers
  const handleCategoryPageChange = (pageNumber) => {
    setCurrentCategoryPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMenuPageChange = (pageNumber) => {
    setCurrentMenuPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isRTL = language === 'ar';

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className={`d-flex align-items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              
              <div className={isRTL ? 'text-end' : 'text-start'}>
                <h1 className="header-title mb-1">
                  {isRTL ? 'قائمة المشروبات' : 'Our Menu'}
                </h1>
                <p className="header-subtitle mb-0">
                  {isRTL ? 'استمتع بأفضل المشروبات' : 'Enjoy our finest food & beverages'}
                </p>
              </div>
            </div>
            
            <button className="btn-language" onClick={toggleLanguage}>
              {isRTL ? '🇬🇧 English' : '🇪🇬 عربي'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-5">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3" style={{ color: '#ffffff' }}>Loading menu...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger text-center">
            <i className="fas fa-exclamation-triangle me-2"></i>
            {error}
          </div>
        ) : (
          <>
            {/* Categories Section */}
            {showCategories && (
              <div className="categories-section">
                <div className="text-center mb-5">
                  <h2 className="section-title">
                    {isRTL ? 'اختر الفئة' : 'Select Category'}
                  </h2>
                  <div className="title-underline mx-auto"></div>
                </div>

                {/* Warning if no categories */}
                {categories.length === 0 && (
                  <div className="alert alert-warning text-center mb-4">
                    <strong>⚠️ No categories found!</strong>
                    <p className="mb-0 mt-2">
                      Please check your  'categories' collection.
                    </p>
                  </div>
                )}

                <div className="row g-4">
                  {currentCategories.map((category) => (
                    <CategoryCard
                      key={category.id}
                      category={category}
                      language={language}
                      onClick={() => handleCategoryClick(category)}
                    />
                  ))}
                </div>

                {/* Category Pagination */}
                {totalCategoryPages > 1 && (
                  <nav className="mt-5">
                    <ul className="pagination justify-content-center">
                      <li className={`page-item ${currentCategoryPage === 1 ? 'disabled' : ''}`}>
                        <button 
                          className="page-link"
                          onClick={() => handleCategoryPageChange(currentCategoryPage - 1)}
                          disabled={currentCategoryPage === 1}
                        >
                          {isRTL ? 'التالي' : 'Previous'}
                        </button>
                      </li>
                      
                      {[...Array(totalCategoryPages)].map((_, index) => (
                        <li 
                          key={index + 1} 
                          className={`page-item ${currentCategoryPage === index + 1 ? 'active' : ''}`}
                        >
                          <button 
                            className="page-link"
                            onClick={() => handleCategoryPageChange(index + 1)}
                          >
                            {index + 1}
                          </button>
                        </li>
                      ))}
                      
                      <li className={`page-item ${currentCategoryPage === totalCategoryPages ? 'disabled' : ''}`}>
                        <button 
                          className="page-link"
                          onClick={() => handleCategoryPageChange(currentCategoryPage + 1)}
                          disabled={currentCategoryPage === totalCategoryPages}
                        >
                          {isRTL ? 'السابق' : 'Next'}
                        </button>
                      </li>
                    </ul>
                  </nav>
                )}
              </div>
            )}

            {/* Menu Items Section */}
            {!showCategories && selectedCategory && (
              <div className="menu-section">
                {/* Back Button & Category Title */}
                <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap gap-3">
                  <button className="btn-back" onClick={handleBackToCategories}>
                    <i className={`fas fa-arrow-${isRTL ? 'right' : 'left'} me-2`}></i>
                    {isRTL ? 'العودة للفئات' : 'Back to Categories'}
                  </button>
                  
                  <h2 className="category-title" style={{ color: selectedCategory.color, margin: 0 }}>
                    {getCloudinaryImageUrl(selectedCategory) ? (
                      <img
                        className="category-title-image"
                        src={getCloudinaryImageUrl(selectedCategory)}
                        alt=""
                      />
                    ) : (
                      <span className="me-2">{selectedCategory.icon || '🍽️'}</span>
                    )}
                    {isRTL ? selectedCategory.nameAr : selectedCategory.nameEn}
                  </h2>
                </div>

                {/* Menu Items Grid */}
                <div className="row g-4">
                  {currentMenuItems.length > 0 ? (
                    currentMenuItems.map(item => (
                      <MenuCard key={item.id} item={item} language={language} />
                    ))
                  ) : (
                    <div className="col-12">
                      <div className="text-center py-5">
                        <div className="empty-state">
                          <i className="fas fa-inbox fa-4x mb-3 text-muted"></i>
                          <h4 className="text-white mb-3">
                            {isRTL ? 'لا توجد عناصر في هذه الفئة' : 'No items in this category'}
                          </h4>
                          
                          <button 
                            className="btn btn-outline-light mt-3"
                            onClick={handleBackToCategories}
                          >
                            {isRTL ? 'العودة للفئات' : 'Back to Categories'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Menu Items Pagination */}
                {totalMenuPages > 1 && currentMenuItems.length > 0 && (
                  <nav className="mt-5">
                    <ul className="pagination justify-content-center">
                      <li className={`page-item ${currentMenuPage === 1 ? 'disabled' : ''}`}>
                        <button 
                          className="page-link"
                          onClick={() => handleMenuPageChange(currentMenuPage - 1)}
                          disabled={currentMenuPage === 1}
                        >
                          {isRTL ? 'التالي' : 'Previous'}
                        </button>
                      </li>
                      
                      {[...Array(totalMenuPages)].map((_, index) => (
                        <li 
                          key={index + 1} 
                          className={`page-item ${currentMenuPage === index + 1 ? 'active' : ''}`}
                        >
                          <button 
                            className="page-link"
                            onClick={() => handleMenuPageChange(index + 1)}
                          >
                            {index + 1}
                          </button>
                        </li>
                      ))}
                      
                      <li className={`page-item ${currentMenuPage === totalMenuPages ? 'disabled' : ''}`}>
                        <button 
                          className="page-link"
                          onClick={() => handleMenuPageChange(currentMenuPage + 1)}
                          disabled={currentMenuPage === totalMenuPages}
                        >
                          {isRTL ? 'السابق' : 'Next'}
                        </button>
                      </li>
                    </ul>
                  </nav>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer py-4 text-center">
        <div className="container">
          <p className="mb-0" style={{ color: '#ffffff' }}>
            {isRTL ? '© 2025 جميع الحقوق محفوظة' : '© 2025 All Rights Reserved'}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
