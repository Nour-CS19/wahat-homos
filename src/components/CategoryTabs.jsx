// components/CategoryCard.jsx
import React from 'react';

/**
 * CategoryCard Component
 * Displays individual category as a clickable card
 * 
 * @param {Object} category - Category data
 * @param {string} language - Current language ('ar' or 'en')
 * @param {Function} onClick - Click handler
 */
function CategoryCard({ category, language, onClick }) {
  const isRTL = language === 'ar';

  return (
    <div className="col-md-6 col-lg-4">
      <div 
        className="category-card"
        style={{ 
          borderColor: category.color,
          '--hover-color': category.color 
        }}
        onClick={onClick}
      >
        <div className="category-card-body" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
          <div className="category-icon" style={{ color: '#ffffff' }}>
            {category.icon}
          </div>
          <h3 className="category-name">
            {language === 'ar' ? category.nameAr : category.nameEn}
          </h3>
          <div className="category-arrow" style={{ color: category.color }}>
            <i className={`fas fa-arrow-${isRTL ? 'left' : 'right'}`}></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoryCard;