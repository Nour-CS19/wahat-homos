// components/DebugPanel.jsx (Optional - Remove in production)
import React, { useState } from 'react';

/**
 * DebugPanel Component
 * Shows current state for debugging - Remove in production
 */
function DebugPanel({ categories, menuItems, selectedCategory }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          background: '#DC2626',
          color: 'white',
          border: 'none',
          padding: '12px 20px',
          borderRadius: '8px',
          cursor: 'pointer',
          zIndex: 9999,
          fontWeight: 'bold',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
        }}
      >
        🐛 Debug
      </button>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: '#1e293b',
        border: '2px solid #DC2626',
        borderRadius: '12px',
        padding: '20px',
        maxWidth: '400px',
        maxHeight: '600px',
        overflow: 'auto',
        zIndex: 9999,
        color: 'white',
        fontSize: '12px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
        <h4 style={{ margin: 0, color: '#DC2626' }}>🐛 Debug Panel</h4>
        <button
          onClick={() => setIsOpen(false)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '20px'
          }}
        >
          ×
        </button>
      </div>

      {/* Categories Debug */}
      <div style={{ marginBottom: '15px', padding: '10px', background: '#334155', borderRadius: '8px' }}>
        <h5 style={{ color: '#FCD34D', marginBottom: '8px' }}>
          📁 Categories ({categories.length})
        </h5>
        {categories.length === 0 ? (
          <p style={{ color: '#DC2626', margin: 0 }}>❌ No categories loaded!</p>
        ) : (
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            {categories.map(cat => (
              <li key={cat.id} style={{ marginBottom: '5px' }}>
                {cat.icon} {cat.nameEn} ({cat.key})
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Menu Items Debug */}
      <div style={{ marginBottom: '15px', padding: '10px', background: '#334155', borderRadius: '8px' }}>
        <h5 style={{ color: '#FCD34D', marginBottom: '8px' }}>
          🍽️ Menu Items ({menuItems.length})
        </h5>
        {menuItems.length === 0 ? (
          <p style={{ color: '#DC2626', margin: 0 }}>❌ No menu items loaded!</p>
        ) : (
          <>
            <p style={{ margin: '0 0 8px 0', color: '#94a3b8' }}>
              Items by category:
            </p>
            {categories.map(cat => {
              const count = menuItems.filter(item => item.category === cat.key).length;
              return (
                <div key={cat.id} style={{ marginBottom: '3px' }}>
                  {cat.icon} {cat.nameEn}: <strong style={{ color: count > 0 ? '#10B981' : '#DC2626' }}>
                    {count}
                  </strong>
                </div>
              );
            })}
          </>
        )}
      </div>

      {/* Selected Category Debug */}
      {selectedCategory && (
        <div style={{ padding: '10px', background: '#334155', borderRadius: '8px' }}>
          <h5 style={{ color: '#FCD34D', marginBottom: '8px' }}>
            🎯 Selected Category
          </h5>
          <p style={{ margin: 0 }}>
            {selectedCategory.icon} {selectedCategory.nameEn} ({selectedCategory.key})
          </p>
          <p style={{ margin: '5px 0 0 0', color: '#94a3b8' }}>
            Items: {menuItems.filter(item => item.category === selectedCategory.key).length}
          </p>
        </div>
      )}

      {/* Quick Tips */}
      <div style={{ marginTop: '15px', padding: '10px', background: '#0EA5E9', borderRadius: '8px' }}>
        <h5 style={{ margin: '0 0 8px 0', fontSize: '12px' }}>💡 Quick Checks:</h5>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '11px' }}>
          <li>Collection names: 'categories' & 'menuItems'</li>
          <li>Category 'key' must match item 'category'</li>
          <li>Price must be a number, not string</li>
          <li>Check Firebase console logs</li>
        </ul>
      </div>
    </div>
  );
}

export default DebugPanel;