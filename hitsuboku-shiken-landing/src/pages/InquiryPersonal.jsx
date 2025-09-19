import React, { useState } from "react";
import { Link } from "react-router-dom";
import './StaticPage.css';

export default function InquiryPersonal() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactMethod: '',
    serviceType: '',
    budget: '',
    timeline: '',
    description: '',
    hasReference: '',
    referenceUrl: '',
    additionalInfo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('個人委託表單提交:', formData);
    alert('感謝您的委託申請！我們會在 24 小時內回覆您。');
  };

  return (
    <div className="static-page-container">
      {/* Hero Section */}
      <section className="static-hero-section">
        <div className="section-container">
          <h1 className="static-hero-title">個人 VTuber 委託</h1>
          <p className="static-hero-subtitle">
            讓我們陪伴您實現夢想，從角色企劃到正式出道，提供完整的支援與專業服務
          </p>
          <div className="static-hero-decoration"></div>
        </div>
      </section>

      {/* 服務說明 Section */}
      <section className="static-content-section">
        <div className="section-container">
          <div className="content-grid">
            <div className="content-text">
              <h2 className="content-title">個人勢 VTuber 的完整解決方案</h2>
              <p className="content-description">
                我們深知個人 VTuber 在起步階段面臨的挑戰。從角色設計到技術支援，
                從內容規劃到品牌建立，我們提供一站式的專業服務，讓您專注於創作本身。
              </p>

              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">🎨</div>
                  <h3>角色設計</h3>
                  <p>原創人設企劃、立繪製作、Live2D 建模與動態調校</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🎯</div>
                  <h3>品牌建立</h3>
                  <p>Logo 設計、視覺識別、社群素材與直播畫面設計</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">📢</div>
                  <h3>內容策劃</h3>
                  <p>出道企劃、內容規劃、社群經營與粉絲互動策略</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🔧</div>
                  <h3>技術支援</h3>
                  <p>直播設備建議、軟體設定、技術問題排解與優化</p>
                </div>
              </div>
            </div>

            <div className="content-visual">
              <div className="visual-placeholder">
                <span>個人委託<br />服務展示</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 委託流程 Section */}
      <section className="process-section">
        <div className="section-container">
          <h2 className="section-title">委託流程</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3 className="step-title">需求洽談</h3>
              <p className="step-description">
                詳細了解您的想法、預算與時程，制定專屬的服務方案
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3 className="step-title">方案確認</h3>
              <p className="step-description">
                提供詳細的專案規劃書，確認服務內容、時程與費用
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3 className="step-title">設計製作</h3>
              <p className="step-description">
                專業團隊進行角色設計、建模製作，定期回報進度並調整
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3 className="step-title">測試調校</h3>
              <p className="step-description">
                完成後進行測試，確保所有功能正常，並進行最終調校
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">05</div>
              <h3 className="step-title">交付支援</h3>
              <p className="step-description">
                正式交付成果，提供使用教學，並持續提供技術支援
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 價格方案 Section */}
      <section className="pricing-section">
        <div className="section-container">
          <h2 className="section-title">價格方案</h2>
          <p className="section-intro">
            我們提供彈性的方案選擇，無論是基礎套餐還是客製化需求，都能找到適合的選項
          </p>

          <div className="pricing-grid">
            <div className="pricing-card">
              <h3 className="pricing-title">基礎方案</h3>
              <div className="pricing-price">$15,000 起</div>
              <ul className="pricing-features">
                <li>基礎角色設計</li>
                <li>簡易立繪製作</li>
                <li>基本 Logo 設計</li>
                <li>社群頭像製作</li>
                <li>基礎技術支援</li>
              </ul>
              <div className="pricing-note">適合初次嘗試的新手</div>
            </div>

            <div className="pricing-card featured">
              <div className="pricing-badge">推薦</div>
              <h3 className="pricing-title">標準方案</h3>
              <div className="pricing-price">$35,000 起</div>
              <ul className="pricing-features">
                <li>完整角色設計</li>
                <li>高品質立繪製作</li>
                <li>Live2D 基礎建模</li>
                <li>品牌視覺設計</li>
                <li>出道企劃支援</li>
                <li>1 個月技術支援</li>
              </ul>
              <div className="pricing-note">最受歡迎的完整方案</div>
            </div>

            <div className="pricing-card">
              <h3 className="pricing-title">專業方案</h3>
              <div className="pricing-price">$60,000 起</div>
              <ul className="pricing-features">
                <li>頂級角色設計</li>
                <li>精緻立繪與表情</li>
                <li>Live2D 進階建模</li>
                <li>完整品牌識別</li>
                <li>內容策劃支援</li>
                <li>3 個月全方位支援</li>
              </ul>
              <div className="pricing-note">追求品質的專業選擇</div>
            </div>
          </div>

          <div className="pricing-note-section">
            <p>* 價格依實際需求調整，歡迎聯繫我們獲得詳細報價</p>
            <p>* 所有方案皆包含基本修改次數，額外修改將酌收費用</p>
          </div>
        </div>
      </section>

      {/* 委託按鈕 Section */}
      <section className="inquiry-action-section">
        <div className="section-container">
          <h2 className="section-title">準備好開始了嗎？</h2>
          <p className="section-intro">
            點擊下方按鈕，開啟您的 VTuber 夢想之旅。我們的專業團隊將全程陪伴。
          </p>
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSfY2jqckaP6ynfCPRliplr951vpRhtcJRYkQIvwSagajM8aLw/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="inquiry-action-button"
          >
            填寫角色委託表單
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="section-container">
          <h2 className="section-title">常見問題</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3 className="faq-question">完成一個 VTuber 角色需要多長時間？</h3>
              <p className="faq-answer">
                依據方案複雜度，基礎方案約 2-4 週，標準方案約 1-2 個月，
                專業方案約 2-3 個月。實際時間會依具體需求調整。
              </p>
            </div>
            <div className="faq-item">
              <h3 className="faq-question">可以只委託部分服務嗎？</h3>
              <p className="faq-answer">
                當然可以！我們提供模組化服務，您可以只選擇需要的項目，
                如僅需角色設計或 Live2D 建模等。
              </p>
            </div>
            <div className="faq-item">
              <h3 className="faq-question">製作過程中可以修改嗎？</h3>
              <p className="faq-answer">
                每個方案都包含一定次數的修改機會。我們會在關鍵階段
                與您確認，確保最終成果符合您的期望。
              </p>
            </div>
            <div className="faq-item">
              <h3 className="faq-question">完成後還會提供技術支援嗎？</h3>
              <p className="faq-answer">
                是的！我們提供後續技術支援，協助您解決使用上的問題，
                支援期間依據選擇的方案而定。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <h2 className="cta-title">準備開始您的 VTuber 之旅？</h2>
          <p className="cta-subtitle">
            讓我們陪伴您實現夢想，創造屬於您的虛擬世界
          </p>
          <div className="cta-buttons">
            <a href="#form-section" className="cta-button primary">
              立即委託
            </a>
            <Link to="/portfolio" className="cta-button secondary">
              查看作品集
            </Link>
          </div>

          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span>contact@hitsuboku-shiken.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">⏰</span>
              <span>週一至週五 10:00-18:00</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}