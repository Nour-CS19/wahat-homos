// components/MenuCard.jsx
import React, { useState } from 'react';
import { getCloudinaryImageUrl } from '../utils/cloudinary';

/**
 * MenuCard Component
 * Displays individual menu item with name, price, and description
 * 
 * @param {Object} item - Menu item data
 * @param {string} language - Current language ('ar' or 'en')
 */
function MenuCard({ item, language }) {
  const isRTL = language === 'ar';
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = imageFailed ? null : getCloudinaryImageUrl(item);

  return (
    <div className="col-md-6 col-lg-4">
      <div className="menu-item-card">
        {imageUrl && (
          <img
            className="menu-item-image"
            src={imageUrl}
            alt={language === 'ar' ? item.nameAr : item.nameEn}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}
        <div className="menu-item-body">
          {/* Item Name and Price */}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <h5 
              className="menu-item-name" 
              style={{ direction: isRTL ? 'rtl' : 'ltr' }}
            >
              {language === 'ar' ? item.nameAr : item.nameEn}
            </h5>
            <span className="menu-item-price">
              {item.price} {isRTL ? 'ج.م' : 'EGP'}
            </span>
          </div>

          {/* Item Description */}
          {(item.descriptionAr || item.descriptionEn) && (
            <p 
              className="menu-item-description" 
              style={{ direction: isRTL ? 'rtl' : 'ltr' }}
            >
              {language === 'ar' ? item.descriptionAr : item.descriptionEn}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
