import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="2" y="2" width="9" height="9" fill="currentColor" />
            <rect x="13" y="2" width="9" height="9" fill="currentColor" />
            <rect x="2" y="13" width="9" height="9" fill="currentColor" />
            <rect x="16" y="16" width="2" height="2" fill="currentColor" />
            <rect x="20" y="16" width="2" height="2" fill="currentColor" />
            <rect x="16" y="20" width="2" height="2" fill="currentColor" />
            <rect x="20" y="20" width="2" height="2" fill="currentColor" />
          </svg>
          <h1>AI Barcode & QR Generator</h1>
        </div>
        <div className="header-actions">
          <span className="version">v1.0.0</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
