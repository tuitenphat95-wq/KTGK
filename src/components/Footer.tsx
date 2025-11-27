import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={footerContentStyle}>
          {/* Company Info */}
          <div style={footerSectionStyle}>
            <h3 style={footerTitleStyle}>Badminton Pro</h3>
            <p style={footerTextStyle}>
              Địa chỉ tin cậy cho những tay vợt chuyên nghiệp. Chúng tôi cung
              cấp các sản phẩm cầu lông chất lượng cao từ các thương hiệu hàng
              đầu thế giới.
            </p>
            <div style={socialLinksStyle}>
              <a href="#" style={socialLinkStyle}>
                Facebook
              </a>
              <a href="#" style={socialLinkStyle}>
                Instagram
              </a>
              <a href="#" style={socialLinkStyle}>
                Twitter
              </a>
              <a href="#" style={socialLinkStyle}>
                YouTube
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={footerSectionStyle}>
            <h4 style={footerSubtitleStyle}>Liên Kết Nhanh</h4>
            <ul style={linkListStyle}>
              <li>
                <Link to="/" style={footerLinkStyle}>
                  Trang Chủ
                </Link>
              </li>
              <li>
                <Link to="/products" style={footerLinkStyle}>
                  Sản Phẩm
                </Link>
              </li>
              <li>
                <Link to="/about" style={footerLinkStyle}>
                  Giới Thiệu
                </Link>
              </li>
              <li>
                <Link to="/contact" style={footerLinkStyle}>
                  Liên Hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div style={footerSectionStyle}>
            <h4 style={footerSubtitleStyle}>Danh Mục</h4>
            <ul style={linkListStyle}>
              <li>
                <a href="#" style={footerLinkStyle}>
                  Vợt Cầu Lông
                </a>
              </li>
              <li>
                <a href="#" style={footerLinkStyle}>
                  Giày Cầu Lông
                </a>
              </li>
              <li>
                <a href="#" style={footerLinkStyle}>
                  Quần Áo
                </a>
              </li>
              <li>
                <a href="#" style={footerLinkStyle}>
                  Phụ Kiện
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div style={footerSectionStyle}>
            <h4 style={footerSubtitleStyle}>Liên Hệ</h4>
            <div style={contactInfoStyle}>
              <p style={contactItemStyle}>123 Đường ABC, Quận 1, TP.HCM</p>
              <p style={contactItemStyle}>0900 123 456</p>
              <p style={contactItemStyle}>info@badmintonpro.vn</p>
              <p style={contactItemStyle}>8:00 - 18:00 (T2 - T6)</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={copyrightStyle}>
          <p style={copyrightTextStyle}>
            © 2024 Badminton Pro. Tất cả các quyền được bảo lưu.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Styles
const footerStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  color: "white",
  padding: "3rem 0 1rem 0",
  marginTop: "auto",
};

const containerStyle: React.CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 1rem",
};

const footerContentStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "2rem",
  marginBottom: "2rem",
};

const footerSectionStyle: React.CSSProperties = {
  padding: "0 1rem",
};

const footerTitleStyle: React.CSSProperties = {
  fontSize: "1.5rem",
  margin: "0 0 1rem 0",
  color: "white",
};

const footerTextStyle: React.CSSProperties = {
  lineHeight: 1.6,
  opacity: 0.9,
  marginBottom: "1.5rem",
};

const socialLinksStyle: React.CSSProperties = {
  display: "flex",
  gap: "1rem",
};

const socialLinkStyle: React.CSSProperties = {
  color: "white",
  textDecoration: "none",
  opacity: 0.9,
};

const footerSubtitleStyle: React.CSSProperties = {
  fontSize: "1.2rem",
  margin: "0 0 1rem 0",
  color: "white",
};

const linkListStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const footerLinkStyle: React.CSSProperties = {
  color: "white",
  textDecoration: "none",
  opacity: 0.9,
  display: "block",
  padding: "0.25rem 0",
};

const contactInfoStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
};

const contactItemStyle: React.CSSProperties = {
  margin: 0,
  opacity: 0.9,
};

const copyrightStyle: React.CSSProperties = {
  borderTop: "1px solid rgba(255,255,255,0.2)",
  paddingTop: "1.5rem",
  textAlign: "center",
};

const copyrightTextStyle: React.CSSProperties = {
  margin: 0,
  opacity: 0.8,
  fontSize: "0.9rem",
};

export default Footer;
