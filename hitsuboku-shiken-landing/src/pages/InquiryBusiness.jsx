import React, { useState } from "react";
import { Link } from "react-router-dom";
import './StaticPage.css';

export default function InquiryBusiness() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    industry: '',
    cooperationType: '',
    projectScale: '',
    budget: '',
    timeline: '',
    targetAudience: '',
    projectDescription: '',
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
    console.log('企業合作表單提交:', formData);
    alert('感謝您的合作諮詢！我們會在 24 小時內回覆您。');
  };

  return (
    <div className="static-page-container">
      {/* Hero Section */}
      <section className="static-hero-section business-hero">
        <div className="section-container">
          <h1 className="static-hero-title">企業合作諮詢</h1>
          <p className="static-hero-subtitle">
            透過 VTuber 行銷，讓您的品牌與年輕世代建立深度連結，創造全新的商業可能性
          </p>
          <div className="static-hero-decoration"></div>
        </div>
      </section>

      {/* 企業服務說明 Section */}
      <section className="static-content-section">
        <div className="section-container">
          <div className="content-grid">
            <div className="content-text">
              <h2 className="content-title">專為企業量身打造的 VTuber 解決方案</h2>
              <p className="content-description">
                在數位原生世代崛起的時代，傳統行銷方式已難以觸及年輕消費者的心。
                VTuber 作為新興的溝通媒介，能夠打破品牌與消費者之間的距離，
                創造更真實、更有溫度的互動體驗。
              </p>

              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">🎯</div>
                  <h3>品牌 VTuber 創建</h3>
                  <p>為您的企業打造專屬虛擬代言人，完整的角色設定與視覺設計</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">📱</div>
                  <h3>整合行銷策略</h3>
                  <p>結合社群媒體、直播平台，制定全方位的數位行銷方案</p>
                </div>
                <div className="feature-card">
                  <div name="feature-icon">🤝</div>
                  <h3>異業合作媒合</h3>
                  <p>連結優質 VTuber 資源，為您的產品或服務找到最適合的合作夥伴</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">📊</div>
                  <h3>效益追蹤分析</h3>
                  <p>完整的數據分析報告，量化行銷成效，優化投資回報率</p>
                </div>
              </div>
            </div>

            <div className="content-visual">
              <div className="visual-placeholder business-visual">
                <span>企業合作<br />解決方案</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 合作模式 Section */}
      <section className="cooperation-section">
        <div className="section-container">
          <h2 className="section-title">合作模式</h2>
          <div className="cooperation-grid">
            <div className="cooperation-card">
              <div className="cooperation-icon">🏢</div>
              <h3>品牌 VTuber 建立</h3>
              <p className="cooperation-description">
                從零開始為您的企業打造專屬的品牌 VTuber，
                包含角色設計、品牌整合、內容策略等完整服務。
              </p>
              <ul className="cooperation-features">
                <li>品牌角色設計與建模</li>
                <li>品牌識別整合</li>
                <li>內容企劃與製作</li>
                <li>社群經營策略</li>
                <li>長期營運支援</li>
              </ul>
            </div>

            <div className="cooperation-card">
              <div className="cooperation-icon">🎪</div>
              <h3>活動合作企劃</h3>
              <p className="cooperation-description">
                與現有知名 VTuber 合作，透過特別企劃、直播活動、
                商品聯名等方式，快速觸及目標客群。
              </p>
              <ul className="cooperation-features">
                <li>VTuber 媒合服務</li>
                <li>活動企劃設計</li>
                <li>直播內容製作</li>
                <li>商品聯名開發</li>
                <li>效益評估報告</li>
              </ul>
            </div>

            <div className="cooperation-card">
              <div className="cooperation-icon">🚀</div>
              <h3>長期戰略夥伴</h3>
              <p className="cooperation-description">
                建立長期合作關係，成為您數位轉型路上的策略夥伴，
                持續優化行銷策略，創造可持續的商業價值。
              </p>
              <ul className="cooperation-features">
                <li>年度行銷策略規劃</li>
                <li>多元合作方案組合</li>
                <li>專案管理與執行</li>
                <li>定期效益檢討</li>
                <li>創新趨勢洞察</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 成功案例 Section */}
      <section className="case-studies-section">
        <div className="section-container">
          <h2 className="section-title">成功案例</h2>
          <div className="case-studies-grid">
            <div className="case-study-card">
              <div className="case-image">
                <img src="https://via.placeholder.com/400x250/FF6B9D/FFFFFF?text=時尚品牌+合作案例" alt="時尚品牌合作案例" />
              </div>
              <div className="case-content">
                <h3>時尚品牌 × VTuber 聯名企劃</h3>
                <p>
                  協助知名服飾品牌與人氣 VTuber 合作，透過限定商品設計、
                  直播試穿活動，成功觸及年輕消費族群，銷售額成長 300%。
                </p>
                <div className="case-results">
                  <span className="result-item">觸及人數: 50萬+</span>
                  <span className="result-item">互動率: 15%</span>
                  <span className="result-item">銷售成長: 300%</span>
                </div>
              </div>
            </div>

            <div className="case-study-card">
              <div className="case-image">
                <img src="https://via.placeholder.com/400x250/4ECDC4/FFFFFF?text=遊戲公司+品牌代言" alt="遊戲公司品牌代言" />
              </div>
              <div className="case-content">
                <h3>遊戲公司品牌 VTuber 代言</h3>
                <p>
                  為手機遊戲公司打造專屬品牌 VTuber，透過定期直播、
                  遊戲攻略分享，有效提升用戶黏著度與付費轉換率。
                </p>
                <div className="case-results">
                  <span className="result-item">用戶增長: 40%</span>
                  <span className="result-item">留存提升: 25%</span>
                  <span className="result-item">付費轉換: +18%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 合作流程 Section */}
      <section className="process-section">
        <div className="section-container">
          <h2 className="section-title">合作流程</h2>
          <div className="process-steps business-process">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3 className="step-title">需求分析</h3>
              <p className="step-description">
                深入了解您的品牌特色、目標客群、行銷目標，
                分析最適合的 VTuber 行銷策略
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3 className="step-title">方案提案</h3>
              <p className="step-description">
                根據需求分析結果，提供詳細的合作方案、
                預算規劃與預期效益評估
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3 className="step-title">資源整合</h3>
              <p className="step-description">
                整合內部創作團隊與外部 VTuber 資源，
                組建專案執行團隊
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3 className="step-title">執行監控</h3>
              <p className="step-description">
                專案正式啟動，定期回報執行進度，
                即時調整策略以確保最佳效果
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">05</div>
              <h3 className="step-title">效益評估</h3>
              <p className="step-description">
                提供完整的效益分析報告，
                評估 ROI 並提出後續優化建議
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 合作諮詢按鈕 Section */}
      <section className="inquiry-action-section">
        <div className="section-container">
          <h2 className="section-title">準備好提升您的品牌影響力了嗎？</h2>
          <p className="section-intro">
            點擊下方按鈕，我們的專業團隊將與您聯繫，共同規劃最適合您的 VTuber 行銷策略。
          </p>
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSfanUmJ1QNeUWxmPVCfnEOBrqh-piiMxz1CRI2HH2WxhucMnA/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="inquiry-action-button"
          >
            填寫企業合作表單
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="section-container">
          <h2 className="section-title">常見問題</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3 className="faq-question">VTuber 行銷適合我們的產業嗎？</h3>
              <p className="faq-answer">
                VTuber 行銷特別適合面向年輕世代的品牌，包括遊戲、時尚、美妝、
                科技等產業。我們會根據您的產業特性，制定最適合的策略。
              </p>
            </div>
            <div className="faq-item">
              <h3 className="faq-question">合作的投資回報率如何評估？</h3>
              <p className="faq-answer">
                我們提供完整的數據追蹤與分析服務，包括觸及率、互動率、
                轉換率等指標，並定期提供 ROI 分析報告。
              </p>
            </div>
            <div className="faq-item">
              <h3 className="faq-question">可以先進行小規模測試嗎？</h3>
              <p className="faq-answer">
                當然可以！我們建議企業從小型專案開始，測試市場反應，
                再逐步擴大合作規模。
              </p>
            </div>
            <div className="faq-item">
              <h3 className="faq-question">如何確保品牌形象的一致性？</h3>
              <p className="faq-answer">
                我們的專業團隊會與您緊密合作，確保所有內容都符合品牌調性，
                並建立完整的品牌指導原則。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section business-cta">
        <div className="section-container">
          <h2 className="cta-title">準備開啟 VTuber 行銷新紀元？</h2>
          <p className="cta-subtitle">
            讓我們成為您的數位轉型夥伴，一起創造品牌的無限可能
          </p>
          <div className="cta-buttons">
            <a href="#form-section" className="cta-button primary">
              立即諮詢
            </a>
            <Link to="/portfolio" className="cta-button secondary">
              查看成功案例
            </Link>
          </div>

          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span>business@hitsuboku-shiken.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>專線：(02) 2345-6789</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">⏰</span>
              <span>週一至週五 09:00-18:00</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}