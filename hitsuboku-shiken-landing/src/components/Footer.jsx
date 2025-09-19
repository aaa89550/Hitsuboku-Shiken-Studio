import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: 'var(--wa-gofun)',
      borderTop: '1px solid var(--wa-hai)',
      padding: 'calc(var(--spacing-unit) * 3) 0 calc(var(--spacing-unit) * 2) 0',
      marginTop: 'calc(var(--spacing-unit) * 4)',
      fontFamily: 'var(--font-gothic)'
    }}>
      <div style={{
        maxWidth: 'var(--max-width)',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Studio Info */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-mincho)',
              fontSize: '1.25rem',
              color: 'var(--wa-sumi)',
              marginBottom: '1rem',
              fontWeight: 'bold'
            }}>
              筆墨紙硯工作室
            </h3>
            <p style={{
              color: 'var(--wa-hai)',
              fontSize: '0.875rem',
              lineHeight: '1.6',
              marginBottom: '1rem'
            }}>
              專業的 VTuber 與內容創作者服務工作室
              <br />
              從角色設計到品牌建立，提供一站式創作支援
            </p>
            <div style={{ fontSize: '0.875rem', color: 'var(--wa-hai)' }}>
              營業時間：週一至週五 10:00-18:00
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-mincho)',
              fontSize: '1rem',
              color: 'var(--wa-sumi)',
              marginBottom: '1rem',
              fontWeight: 'bold'
            }}>
              快速連結
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link
                to="/portfolio"
                style={{
                  color: 'var(--wa-hai)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
              >
                合作實績
              </Link>
              <Link
                to="/inquiry"
                style={{
                  color: 'var(--wa-hai)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
              >
                委託流程
              </Link>
              <Link
                to="/join"
                style={{
                  color: 'var(--wa-hai)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
              >
                創作者加入
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-mincho)',
              fontSize: '1rem',
              color: 'var(--wa-sumi)',
              marginBottom: '1rem',
              fontWeight: 'bold'
            }}>
              服務項目
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link
                to="/services"
                style={{
                  color: 'var(--wa-hai)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
              >
                角色創造服務
              </Link>
              <Link
                to="/services"
                style={{
                  color: 'var(--wa-hai)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
              >
                品牌視覺設計
              </Link>
              <Link
                to="/services"
                style={{
                  color: 'var(--wa-hai)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
              >
                內容行銷策劃
              </Link>
              <Link
                to="/services"
                style={{
                  color: 'var(--wa-hai)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
              >
                商業合作諮詢
              </Link>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-mincho)',
              fontSize: '1rem',
              color: 'var(--wa-sumi)',
              marginBottom: '1rem',
              fontWeight: 'bold'
            }}>
              聯絡我們
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--wa-hai)' }}>
                📧 contact@hitsuboku-shiken.com
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                {/* Social Media Icons - placeholder for future implementation */}
                <span style={{ fontSize: '0.875rem', color: 'var(--wa-hai)' }}>
                  關注我們：
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {/* Twitter/X */}
                  <a
                    href="#"
                    style={{
                      display: 'inline-block',
                      width: '24px',
                      height: '24px',
                      backgroundColor: 'var(--wa-hai)',
                      borderRadius: '50%',
                      textAlign: 'center',
                      lineHeight: '24px',
                      fontSize: '12px',
                      color: 'var(--wa-gofun)',
                      textDecoration: 'none',
                      transition: 'background-color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--wa-murasaki)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--wa-hai)'}
                  >
                    X
                  </a>
                  {/* YouTube */}
                  <a
                    href="#"
                    style={{
                      display: 'inline-block',
                      width: '24px',
                      height: '24px',
                      backgroundColor: 'var(--wa-hai)',
                      borderRadius: '50%',
                      textAlign: 'center',
                      lineHeight: '24px',
                      fontSize: '12px',
                      color: 'var(--wa-gofun)',
                      textDecoration: 'none',
                      transition: 'background-color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--wa-murasaki)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--wa-hai)'}
                  >
                    YT
                  </a>
                  {/* Discord */}
                  <a
                    href="#"
                    style={{
                      display: 'inline-block',
                      width: '24px',
                      height: '24px',
                      backgroundColor: 'var(--wa-hai)',
                      borderRadius: '50%',
                      textAlign: 'center',
                      lineHeight: '24px',
                      fontSize: '12px',
                      color: 'var(--wa-gofun)',
                      textDecoration: 'none',
                      transition: 'background-color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--wa-murasaki)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--wa-hai)'}
                  >
                    DC
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Line */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(to right, transparent, var(--wa-hai), transparent)',
          margin: '2rem 0 1.5rem 0'
        }}></div>

        {/* Copyright */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{
            color: 'var(--wa-hai)',
            fontSize: '0.875rem',
            margin: 0
          }}>
            &copy; {currentYear} 筆墨紙硯工作室 (Hitsuboku Shiken Studio). All Rights Reserved.
          </p>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem' }}>
            <a
              href="#"
              style={{
                color: 'var(--wa-hai)',
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
            >
              隱私政策
            </a>
            <a
              href="#"
              style={{
                color: 'var(--wa-hai)',
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--wa-murasaki)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--wa-hai)'}
            >
              服務條款
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
