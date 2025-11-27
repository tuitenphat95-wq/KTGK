import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Header: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const { state } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false); // ← THÊM STATE MỚI

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
      setIsUserMenuOpen(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const cartItemCount = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        <Link to="/" style={logoStyle}>
          🏸 Badminton Pro
        </Link>

        <nav style={{ ...navStyle, ...(isMenuOpen ? navOpenStyle : {}) }}>
          <Link
            to="/"
            style={navLinkStyle}
            onClick={() => setIsMenuOpen(false)}
          >
            Trang chủ
          </Link>
          <Link
            to="/products"
            style={navLinkStyle}
            onClick={() => setIsMenuOpen(false)}
          >
            Sản phẩm
          </Link>
          <Link
            to="/about"
            style={navLinkStyle}
            onClick={() => setIsMenuOpen(false)}
          >
            Giới thiệu
          </Link>
          <Link
            to="/contact"
            style={navLinkStyle}
            onClick={() => setIsMenuOpen(false)}
          >
            Liên hệ
          </Link>
        </nav>

        <div style={headerActionsStyle}>
          <Link to="/cart" style={cartIconStyle}>
            🛒 {cartItemCount > 0 && `(${cartItemCount})`}
          </Link>

          {currentUser ? (
            <div
              style={userMenuStyle}
              onMouseEnter={() => setIsUserMenuOpen(true)}
              onMouseLeave={() => setIsUserMenuOpen(false)}
            >
              <span style={userGreetingStyle}>
                Xin chào, {currentUser.displayName || currentUser.email}
                {currentUser.role === "admin" && " (Admin)"}
              </span>
              <div
                style={{
                  ...dropdownStyle,
                  ...(isUserMenuOpen ? dropdownOpenStyle : {}),
                }}
              >
                <Link
                  to="/profile"
                  style={dropdownItemStyle}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsUserMenuOpen(false);
                  }}
                >
                  Hồ sơ
                </Link>
                {currentUser.role === "admin" && (
                  <Link
                    to="/admin"
                    style={dropdownItemStyle}
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsUserMenuOpen(false);
                    }}
                  >
                    Quản trị
                  </Link>
                )}
                <button onClick={handleLogout} style={dropdownItemStyle}>
                  Đăng xuất
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" style={loginBtnStyle}>
              Đăng nhập
            </Link>
          )}

          <button
            style={menuToggleStyle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

// Styles
const headerStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  color: "white",
  padding: "1rem 0",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  position: "sticky",
  top: 0,
  zIndex: 1000,
};

const containerStyle: React.CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 2rem",
  position: "relative",
};

const logoStyle: React.CSSProperties = {
  fontSize: "1.8rem",
  fontWeight: "bold",
  color: "white",
  textDecoration: "none",
};

const navStyle: React.CSSProperties = {
  display: "flex",
  gap: "2rem",
  alignItems: "center",
};

const navOpenStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  position: "absolute",
  top: "100%",
  left: 0,
  right: 0,
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  padding: "1rem",
};

const navLinkStyle: React.CSSProperties = {
  color: "white",
  textDecoration: "none",
  fontWeight: 500,
  transition: "color 0.3s",
  padding: "0.5rem 0",
};

const headerActionsStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "1rem",
};

const cartIconStyle: React.CSSProperties = {
  color: "white",
  textDecoration: "none",
  fontSize: "1.2rem",
  padding: "0.5rem",
  borderRadius: "5px",
  transition: "background 0.3s",
  background: "rgba(255,255,255,0.1)",
};

const loginBtnStyle: React.CSSProperties = {
  background: "#ff6b35",
  color: "white",
  padding: "0.5rem 1rem",
  borderRadius: "5px",
  textDecoration: "none",
  fontWeight: 500,
  transition: "background 0.3s",
  border: "none",
  cursor: "pointer",
};

const userMenuStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  cursor: "pointer",
};

const userGreetingStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  padding: "0.5rem",
  background: "rgba(255,255,255,0.1)",
  borderRadius: "5px",
};

const dropdownStyle: React.CSSProperties = {
  position: "absolute",
  top: "100%",
  right: 0,
  background: "white",
  borderRadius: "5px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  minWidth: "150px",
  display: "none", // ← BAN ĐẦU ẨN
  flexDirection: "column",
};

const dropdownOpenStyle: React.CSSProperties = {
  display: "flex", // ← HIỆN KHI HOVER
};

const dropdownItemStyle: React.CSSProperties = {
  display: "block",
  padding: "0.75rem 1rem",
  color: "#333",
  textDecoration: "none",
  borderBottom: "1px solid #eee",
  transition: "background 0.3s",
  background: "none",
  border: "none",
  width: "100%",
  textAlign: "left",
  cursor: "pointer",
  fontFamily: "inherit",
  fontSize: "inherit",
};

const menuToggleStyle: React.CSSProperties = {
  display: "none",
  background: "none",
  border: "none",
  color: "white",
  fontSize: "1.5rem",
  cursor: "pointer",
};

export default Header;
