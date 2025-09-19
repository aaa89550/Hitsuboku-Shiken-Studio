import React from "react";
import { Link } from "react-router-dom";
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      {/* Section (a): Hero Section - YouTube Video Background */}
      <section className="hero-section">
        <div className="hero-video-background">
          <iframe
            src="https://www.youtube.com/embed/NLdZ8Zex1cw?autoplay=1&mute=1&loop=1&playlist=NLdZ8Zex1cw&controls=0&showinfo=0&modestbranding=1&iv_load_policy=3&disablekb=1"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
            title="YouTube video background"
          ></iframe>
        </div>
        <div className="hero-content">
          <div className="hero-vertical-text">Traditional</div>
          <h1 className="hero-title">筆墨紙硯工作室</h1>
          <p className="hero-subtitle">承載千年的創造力，化為數位時代的力量</p>
          <p className="hero-description">
            在這裡，夢想被看見，靈感得以成真。
            <br />
            從傳統文房四寶到現代 VTuber，延續創作的永恆精神。
          </p>
          <div className="hero-cta">
            <Link to="/services" className="hero-button primary">
              探索我們的服務
            </Link>
            <Link to="/portfolio" className="hero-button secondary">
              查看作品集
            </Link>
          </div>
        </div>
      </section>

      {/* Section (b): 工作室理念 - 品牌故事與價值觀 */}
      <section className="philosophy-section">
        <div className="section-container">
          <h2 className="section-title">工作室理念</h2>
          <div className="philosophy-content">
            <div className="philosophy-text">
              <h3>我們的起點</h3>
              <p>
                「筆墨紙硯」象徵著古今創作的根基。它們記錄思想、孕育靈感，千年來承載著文化的重量。
                如今，在數位時代，這份精神幻化而生，成為筆墨紙硯工作室。
              </p>
              <p>
                我們不只是服務提供者，更像是筆墨紙硯化身的延續，帶著創造的底蘊，
                走進 VTuber 與數位內容的世界，將熱愛轉化為支援，將文化化為新的舞台。
              </p>
            </div>
            <div className="philosophy-visual">
              <div className="traditional-elements">
                <div className="element">筆</div>
                <div className="element">墨</div>
                <div className="element">紙</div>
                <div className="element">硯</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section (c): 服務對象 - 針對不同客群的說明 */}
      <section className="target-audience-section">
        <div className="section-container">
          <h2 className="section-title">我們的服務對象</h2>
          <p className="section-intro">
            我們的起心動念，來自對 VTuber 文化的熱愛。VTuber 不只是娛樂，
            而是一種社群語言，能讓品牌、創作者與觀眾建立真誠的連結。
          </p>
          <div className="audience-grid">
            <div className="audience-card">
              <div className="card-icon">🎭</div>
              <h3>個人 VTuber</h3>
              <p>
                我們協助角色誕生、內容規劃與出道支援，讓你不再孤單。
                從人設企劃到 Live2D 建模，完整的角色創造服務。
              </p>
              <Link to="/inquiry-personal" className="card-link">
                了解更多 →
              </Link>
            </div>
            <div className="audience-card">
              <div className="card-icon">🏢</div>
              <h3>企業品牌</h3>
              <p>
                我們設計整合行銷，從角色打造到業配合作，幫助你與年輕世代對話。
                專業的品牌 VTuber 解決方案。
              </p>
              <Link to="/inquiry-business" className="card-link">
                了解更多 →
              </Link>
            </div>
            <div className="audience-card">
              <div className="card-icon">🎨</div>
              <h3>創作者</h3>
              <p>
                我們提供契約、款項保障與專案管理，讓你專心創作，減少溝通負擔。
                成為我們的合作夥伴。
              </p>
              <Link to="/creator-join" className="card-link">
                加入我們 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section (d): 核心服務預覽 - 四大服務領域簡介 */}
      <section className="core-services-section">
        <div className="section-container">
          <h2 className="section-title">核心服務</h2>
          <div className="services-preview-grid">
            <div className="service-preview-card">
              <div className="service-icon">🎨</div>
              <h3>角色創造服務</h3>
              <p>人物設計、立繪製作、Live2D 建模與動態調校</p>
              <Link to="/services/character-creation" className="service-link">
                查看詳情
              </Link>
            </div>
            <div className="service-preview-card">
              <div className="service-icon">🎯</div>
              <h3>品牌視覺設計</h3>
              <p>Logo 設計、品牌識別、視覺系統建立</p>
              <Link to="/services/brand-visuals" className="service-link">
                查看詳情
              </Link>
            </div>
            <div className="service-preview-card">
              <div className="service-icon">📢</div>
              <h3>內容行銷策劃</h3>
              <p>內容企劃、社群經營、多媒體產製</p>
              <Link to="/services/content-marketing" className="service-link">
                查看詳情
              </Link>
            </div>
            <div className="service-preview-card">
              <div className="service-icon">🤝</div>
              <h3>商業合作諮詢</h3>
              <p>異業合作、專案執行、長期夥伴方案</p>
              <Link to="/services/business-collab" className="service-link">
                查看詳情
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section (e): 成功案例輪播 - 精選作品展示 */}
      <section className="success-cases-section">
        <div className="section-container">
          <h2 className="section-title">成功案例</h2>
          <div className="cases-carousel">
            {/* 靜態展示，未來可加入輪播功能 */}
            <div className="case-slide active">
              <div className="case-image">
                <img src="https://via.placeholder.com/600x400/FFB6C1/FFFFFF?text=櫻月あかり" alt="櫻月あかり" />
              </div>
              <div className="case-info">
                <h3>櫻月あかり</h3>
                <p>清新可愛的櫻花主題 VTuber，從人設企劃到 Live2D 製作的完整案例</p>
                <div className="case-tags">
                  <span className="tag">角色設計</span>
                  <span className="tag">Live2D</span>
                  <span className="tag">品牌建立</span>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn prev">‹</button>
            <div className="carousel-indicators">
              <span className="indicator active"></span>
              <span className="indicator"></span>
              <span className="indicator"></span>
            </div>
            <button className="carousel-btn next">›</button>
          </div>
        </div>
      </section>

      {/* Section (f): CTA 區塊 - 行動呼籲與聯繫方式 */}
      <section className="cta-section">
        <div className="section-container">
          <div className="cta-content">
            <h2 className="cta-title">準備開始您的創作之旅？</h2>
            <p className="cta-subtitle">
              無論您是 VTuber、創作者，還是品牌，
              <br />
              我們都願意成為您的後援與橋樑。
            </p>
            <p className="cta-description">
              一起把靈感化為價值，把合作化為長遠。
            </p>
            <div className="cta-buttons">
              <Link to="/inquiry/personal" className="cta-button primary">
                個人勢委託
              </Link>
              <Link to="/inquiry/business" className="cta-button primary">
                企業合作
              </Link>
              <Link to="/portfolio" className="cta-button secondary">
                創作者加入
              </Link>
            </div>
          </div>
          <div className="cta-contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span>contact@hitsuboku-shiken.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">⏰</span>
              <span>營業時間：週一至週五 10:00-18:00</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}