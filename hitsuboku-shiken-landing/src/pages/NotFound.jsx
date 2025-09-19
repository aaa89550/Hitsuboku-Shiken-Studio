import React from "react";
import { Link } from "react-router-dom";
import './StaticPage.css';

function NotFound() {
  return (
    <div className="static-page">
      <div className="static-header">
        <h1 className="static-title">404 - 頁面不存在</h1>
        <p className="static-subtitle">
          抱歉，您所尋找的頁面似乎不在這裡，讓我們為您指引正確的方向
        </p>
      </div>

      <div className="static-content">
        <div className="content-section">
          <h2 className="section-title">可能的原因</h2>
          <div className="section-content">
            <p>• 網址輸入錯誤</p>
            <p>• 頁面已被移動或刪除</p>
            <p>• 連結已過期</p>
          </div>
        </div>

        <div className="cta-section">
          <h2 className="cta-title">返回正確的路徑</h2>
          <p className="cta-description">
            您可以回到首頁，或者瀏覽我們的服務頁面
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="cta-button">
              回到首頁
            </Link>
            <Link to="/portfolio" className="cta-button">
              查看作品
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;

