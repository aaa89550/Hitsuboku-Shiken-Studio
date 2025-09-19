import React from "react";
import { Link } from "react-router-dom";
import './Services.css';

export default function Services() {
  return (
    <div className="services-container">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="section-container">
          <h1 className="services-title">我們的服務</h1>
          <p className="services-subtitle">
            從角色誕生到品牌建立，提供 VTuber 與數位內容創作的完整解決方案
          </p>
        </div>
      </section>

      {/* Section (g): 角色創造服務 */}
      <section className="service-detail-section character-creation">
        <div className="section-container">
          <div className="service-detail-content">
            <div className="service-detail-text">
              <h2 className="service-detail-title">角色創造服務</h2>
              <p className="service-detail-description">
                從人設企劃到 Live2D 製作的一條龍服務，讓您的虛擬角色擁有獨特的靈魂與生命力。
                我們的專業團隊將協助您打造獨一無二的 VTuber 角色。
              </p>
              <div className="service-features">
                <div className="feature-item">
                  <span className="feature-icon">🎨</span>
                  <span>原創角色設計</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🖼️</span>
                  <span>高品質立繪製作</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🎭</span>
                  <span>Live2D 動畫建模</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">⚙️</span>
                  <span>動態調校與優化</span>
                </div>
              </div>
              <Link to="/services/character-creation" className="service-detail-button">
                了解詳情
              </Link>
            </div>
            <div className="service-detail-visual">
              <div className="service-placeholder">
                <span>角色創造<br />展示區域</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section (h): 品牌視覺設計 */}
      <section className="service-detail-section brand-visuals">
        <div className="section-container">
          <div className="service-detail-content reverse">
            <div className="service-detail-visual">
              <div className="service-placeholder">
                <span>品牌視覺<br />展示區域</span>
              </div>
            </div>
            <div className="service-detail-text">
              <h2 className="service-detail-title">品牌視覺設計</h2>
              <p className="service-detail-description">
                打造專屬的視覺形象，讓您的品牌在眾多 VTuber 中脫穎而出。
                從 Logo 設計到完整的品牌識別系統，我們提供全方位的視覺設計服務。
              </p>
              <div className="service-features">
                <div className="feature-item">
                  <span className="feature-icon">🎯</span>
                  <span>Logo 與標誌設計</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🎨</span>
                  <span>品牌色彩系統</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📱</span>
                  <span>社群媒體素材</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🖼️</span>
                  <span>直播畫面設計</span>
                </div>
              </div>
              <Link to="/services/brand-visuals" className="service-detail-button">
                了解詳情
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section (i): 內容行銷策劃 */}
      <section className="service-detail-section content-marketing">
        <div className="section-container">
          <div className="service-detail-content">
            <div className="service-detail-text">
              <h2 className="service-detail-title">內容行銷策劃</h2>
              <p className="service-detail-description">
                專業的內容策略與執行，讓您的品牌故事深入人心。
                從社群經營到影音製作，我們協助您建立與粉絲的深度連結。
              </p>
              <div className="service-features">
                <div className="feature-item">
                  <span className="feature-icon">📝</span>
                  <span>內容策略企劃</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📱</span>
                  <span>社群媒體經營</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🎬</span>
                  <span>影音內容製作</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📊</span>
                  <span>數據分析優化</span>
                </div>
              </div>
              <Link to="/inquiry/business" className="service-detail-button">
                了解詳情
              </Link>
            </div>
            <div className="service-detail-visual">
              <div className="service-placeholder">
                <span>內容行銷<br />展示區域</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section (j): 商業合作諮詢 */}
      <section className="service-detail-section business-collab">
        <div className="section-container">
          <div className="service-detail-content reverse">
            <div className="service-detail-visual">
              <div className="service-placeholder">
                <span>商業合作<br />展示區域</span>
              </div>
            </div>
            <div className="service-detail-text">
              <h2 className="service-detail-title">商業合作諮詢</h2>
              <p className="service-detail-description">
                專業的商業合作顧問服務，為您開拓 VTuber 市場的無限可能。
                我們協助品牌與 VTuber 建立互利共贏的合作關係。
              </p>
              <div className="service-features">
                <div className="feature-item">
                  <span className="feature-icon">🤝</span>
                  <span>異業合作媒合</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📋</span>
                  <span>專案管理執行</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">💼</span>
                  <span>長期夥伴方案</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📈</span>
                  <span>效益分析報告</span>
                </div>
              </div>
              <Link to="/inquiry/business" className="service-detail-button">
                了解詳情
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section (e): CTA 區塊 */}
      <section className="services-cta-section">
        <div className="section-container">
          <div className="services-cta-content">
            <h2 className="services-cta-title">準備開始您的創作之旅？</h2>
            <p className="services-cta-subtitle">
              無論您需要哪種服務，我們的專業團隊都已準備好為您提供最佳解決方案。
            </p>
            <div className="services-cta-buttons">
              <Link to="/inquiry-personal" className="services-cta-button primary">
                個人勢委託
              </Link>
              <Link to="/inquiry-business" className="services-cta-button primary">
                企業合作諮詢
              </Link>
              <Link to="/portfolio" className="services-cta-button secondary">
                查看作品集
              </Link>
            </div>
          </div>
          <div className="services-contact-info">
            <div className="contact-detail">
              <span className="contact-icon">📧</span>
              <div>
                <strong>聯繫我們</strong>
                <br />
                contact@hitsuboku-shiken.com
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">⏰</span>
              <div>
                <strong>營業時間</strong>
                <br />
                週一至週五 10:00-18:00
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">📞</span>
              <div>
                <strong>諮詢服務</strong>
                <br />
                免費初步諮詢
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

