import React, { useState } from "react";
import { Link } from "react-router-dom";
import './Portfolio.css';

// 虛構的作品資料
const portfolioData = [
  {
    id: 1,
    vtuberName: "櫻月あかり",
    type: "live2d",
    artist: "雪野繪師",
    modeler: "Tech Studios",
    description: "清新可愛的櫻花主題 VTuber，擁有豐富的表情變化和精緻的動作細節。",
    image: "https://via.placeholder.com/400x300/FFB6C1/FFFFFF?text=櫻月あかり",
    category: "角色設計"
  },
  {
    id: 2,
    vtuberName: "夜空ひかる",
    type: "branding",
    artist: "月光設計室",
    modeler: "星辰工作室",
    description: "神秘夢幻的星空主題 VTuber，專門進行深夜直播的溫暖陪伴型角色。",
    image: "https://via.placeholder.com/400x300/4B0082/FFFFFF?text=夜空ひかる",
    category: "品牌設計"
  },
  {
    id: 3,
    vtuberName: "森林の妖精",
    type: "live2d",
    artist: "自然繪畫社",
    modeler: "Green Motion",
    description: "充滿自然氣息的森林妖精，擁有治癒系的聲音和溫和的個性。",
    image: "https://via.placeholder.com/400x300/228B22/FFFFFF?text=森林の妖精",
    category: "角色設計"
  },
  {
    id: 4,
    vtuberName: "電子少女 Zara",
    type: "branding",
    artist: "未來設計局",
    modeler: "Cyber Works",
    description: "科技感十足的電子音樂 VTuber，專精於DJ直播和音樂創作。",
    image: "https://via.placeholder.com/400x300/00CED1/FFFFFF?text=電子少女+Zara",
    category: "品牌設計"
  },
  {
    id: 5,
    vtuberName: "古典書生 文雅",
    type: "live2d",
    artist: "墨香工作室",
    modeler: "Classic Animation",
    description: "優雅知性的古風學者，擅長文學解說和書法教學直播。",
    image: "https://via.placeholder.com/400x300/8B4513/FFFFFF?text=古典書生+文雅",
    category: "角色設計"
  },
  {
    id: 6,
    vtuberName: "甜心烘焙師 Momo",
    type: "branding",
    artist: "甜蜜設計房",
    modeler: "Sweet Studios",
    description: "可愛活潑的烘焙主題 VTuber，以料理教學和美食分享為主要內容。",
    image: "https://via.placeholder.com/400x300/FF69B4/FFFFFF?text=甜心烘焙師+Momo",
    category: "品牌設計"
  }
];

// 輪播作品資料
const featuredWorks = [
  {
    id: 1,
    name: "櫻月あかり",
    description: "清新可愛的櫻花主題 VTuber，從人設企劃到 Live2D 製作的完整案例",
    image: "https://via.placeholder.com/800x400/FFB6C1/FFFFFF?text=櫻月あかり",
    tags: ["角色設計", "Live2D", "品牌建立"]
  },
  {
    id: 2,
    name: "夜空ひかる",
    description: "神秘夢幻的星空主題品牌設計，完整的視覺識別系統建立",
    image: "https://via.placeholder.com/800x400/4B0082/FFFFFF?text=夜空ひかる",
    tags: ["品牌設計", "視覺識別", "UI設計"]
  },
  {
    id: 3,
    name: "森林の妖精",
    description: "自然治癒系角色的完整建模與動畫製作專案",
    image: "https://via.placeholder.com/800x400/228B22/FFFFFF?text=森林の妖精",
    tags: ["角色設計", "Live2D", "動畫製作"]
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [filteredWorks, setFilteredWorks] = useState(portfolioData);
  const [showCreatorForm, setShowCreatorForm] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    if (newFilter === 'all') {
      setFilteredWorks(portfolioData);
    } else {
      setFilteredWorks(portfolioData.filter(work => work.category === newFilter));
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredWorks.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredWorks.length) % featuredWorks.length);
  };

  const filterOptions = [
    { value: 'all', label: '全部作品' },
    { value: '角色設計', label: '角色設計' },
    { value: '品牌設計', label: '品牌設計' },
  ];

  return (
    <div className="portfolio-container">
      {/* Section (k): 輪播區 - 精選作品展示 */}
      <section className="featured-carousel-section">
        <div className="section-container">
          <h1 className="portfolio-title">作品實績</h1>
          <p className="portfolio-subtitle">
            從角色誕生到品牌建立，每一個專案都承載著創作者的夢想與我們的專業技術。
          </p>

          <div className="carousel-container">
            <div className="carousel-slide-wrapper" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {featuredWorks.map((work, index) => (
                <div key={work.id} className="carousel-slide">
                  <div className="carousel-image">
                    <img src={work.image} alt={work.name} />
                  </div>
                  <div className="carousel-content">
                    <h3 className="carousel-title">{work.name}</h3>
                    <p className="carousel-description">{work.description}</p>
                    <div className="carousel-tags">
                      {work.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="carousel-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
            <button className="carousel-btn next" onClick={nextSlide}>›</button>

            <div className="carousel-indicators">
              {featuredWorks.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section (m): 作品列表區 - 可篩選的作品展示 */}
      <section className="portfolio-grid-section">
        <div className="section-container">
          <h2 className="section-title">完整作品列表</h2>

          {/* Filter Buttons */}
          <div className="filter-container">
            {filterOptions.map(option => (
              <button
                key={option.value}
                className={`filter-button ${filter === option.value ? 'active' : ''}`}
                onClick={() => handleFilterChange(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          {filteredWorks.length > 0 ? (
            <div className="portfolio-grid">
              {filteredWorks.map(work => (
                <div key={work.id} className="work-card">
                  <div className="work-image-container">
                    <img
                      src={work.image}
                      alt={work.vtuberName}
                      className="work-image"
                    />
                    <div className="work-overlay"></div>
                    <div className="work-type-badge">
                      {work.type === 'live2d' ? 'Live2D' : 'Branding'}
                    </div>
                  </div>

                  <div className="work-info">
                    <h3 className="work-title">{work.vtuberName}</h3>
                    <p className="work-description">{work.description}</p>

                    <div className="work-details">
                      <div className="work-detail-item">
                        <span className="work-detail-label">繪師：</span>
                        <span className="work-detail-value">{work.artist}</span>
                      </div>
                      <div className="work-detail-item">
                        <span className="work-detail-label">建模：</span>
                        <span className="work-detail-value">{work.modeler}</span>
                      </div>
                      <div className="work-detail-item">
                        <span className="work-detail-label">類型：</span>
                        <span className="work-detail-value">{work.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="portfolio-empty">
              <h3 className="portfolio-empty-title">暫無相關作品</h3>
              <p className="portfolio-empty-description">
                請選擇其他分類查看我們的精彩作品，或聯繫我們了解更多服務內容。
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Section (n): 創作者加入按鈕 */}
      <div className="creator-join-section">
        <a 
          href="https://docs.google.com/forms/d/e/1FAIpQLSdmQQb8G07VSexu015u9WHmztkN32Hb7ZOZ4Bk76rD247lGLA/viewform?usp=header"
          target="_blank"
          rel="noopener noreferrer"
          className="creator-join-button"
        >
          成為我們的創作者夥伴
        </a>
        <p className="creator-join-subtitle">如果您是優秀的繪師、建模師或設計師，歡迎與我們合作，共同創造更多精彩作品。</p>
      </div>

      {/* CTA 區塊 */}
      <section className="portfolio-cta-section">
        <div className="section-container">
          <h2 className="cta-title">喜歡我們的作品嗎？</h2>
          <p className="cta-subtitle">
            讓我們為您打造獨一無二的 VTuber 角色與品牌形象
          </p>
          <div className="cta-buttons">
            <Link to="/inquiry-personal" className="cta-button primary">
              開始您的專案
            </Link>
            <Link to="/services" className="cta-button secondary">
              了解服務內容
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}