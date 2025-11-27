import React, { useState } from "react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [btnHover, setBtnHover] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={pageBg}>
      <div style={container}>
        {/* HEADER */}
        <section style={headerWrap}>
          <h1 style={headerTitle}>Liên Hệ Với Chúng Tôi</h1>
          <p style={headerDesc}>
            Mọi thắc mắc của bạn sẽ được đội ngũ chuyên gia phản hồi nhanh nhất.
          </p>
        </section>

        {/* CONTENT GRID */}
        <div style={grid}>
          {/* LEFT */}
          <div style={leftCard}>
            <h2 style={title}>Thông Tin Liên Hệ</h2>

            {[
              {
                icon: "◆",
                title: "Địa Chỉ",
                text: "123 Đường ABC, Phường XYZ\nQuận 1, TP. Hồ Chí Minh",
              },
              {
                icon: "■",
                title: "Điện Thoại",
                text: "Hotline: 0900 123 456\nVăn phòng: 028 1234 5678",
              },
              {
                icon: "●",
                title: "Email",
                text: "info@badmintonpro.vn\nsupport@badmintonpro.vn",
              },
              {
                icon: "▣",
                title: "Giờ Làm Việc",
                text: "T2 - T6: 8:00 - 18:00\nT7: 8:00 - 12:00\nCN: Nghỉ",
              },
            ].map((item, i) => (
              <div key={i} style={contactItem}>
                <div style={icon}>{item.icon}</div>
                <div>
                  <h3 style={itemTitle}>{item.title}</h3>
                  <p style={itemText}>{item.text}</p>
                </div>
              </div>
            ))}

            {/* MAP */}
            <div style={map}>
              <div style={mapPlaceholder}>
                BẢN ĐỒ GOOGLE MAPS
                <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>
                  Hiển thị bản đồ tại đây
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div style={rightCard}>
            <h2 style={title}>Gửi Tin Nhắn</h2>

            <form onSubmit={handleSubmit} style={form}>
              {/* ROW 1 */}
              <div style={row}>
                <div style={group}>
                  <label style={label}>Họ và Tên *</label>
                  <input
                    style={input}
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nhập họ và tên"
                  />
                </div>

                <div style={group}>
                  <label style={label}>Email *</label>
                  <input
                    style={input}
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Nhập email"
                  />
                </div>
              </div>

              {/* ROW 2 */}
              <div style={row}>
                <div style={group}>
                  <label style={label}>Số Điện Thoại</label>
                  <input
                    style={input}
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Nhập số điện thoại"
                  />
                </div>

                <div style={group}>
                  <label style={label}>Chủ Đề *</label>
                  <select
                    style={input}
                    required
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">Chọn chủ đề</option>
                    <option value="product">Tư vấn sản phẩm</option>
                    <option value="technical">Hỗ trợ kỹ thuật</option>
                    <option value="warranty">Bảo hành</option>
                    <option value="complaint">Khiếu nại</option>
                    <option value="other">Khác</option>
                  </select>
                </div>
              </div>

              {/* MESSAGE */}
              <div style={group}>
                <label style={label}>Nội Dung Tin Nhắn *</label>
                <textarea
                  style={textarea}
                  rows={6}
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Nhập nội dung tin nhắn..."
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                style={{
                  ...button,
                  ...(btnHover ? buttonHover : {}),
                }}
                onMouseEnter={() => setBtnHover(true)}
                onMouseLeave={() => setBtnHover(false)}
              >
                Gửi Tin Nhắn
              </button>
            </form>
          </div>
        </div>

        {/* FAQ */}
        <section style={faqCard}>
          <h2 style={title}>Câu Hỏi Thường Gặp</h2>

          <div style={faqGrid}>
            {[
              {
                q: "Làm thế nào để chọn vợt phù hợp?",
                a: "Đội ngũ chuyên gia sẽ tư vấn dựa trên trình độ và phong cách chơi.",
              },
              {
                q: "Thời gian bảo hành bao lâu?",
                a: "Sản phẩm được bảo hành chính hãng 12 tháng.",
              },
              {
                q: "Có giao hàng toàn quốc?",
                a: "Có. Miễn phí giao hàng cho đơn từ 500.000đ tại TP.HCM.",
              },
              {
                q: "Có được thử vợt trước khi mua?",
                a: "Bạn có thể thử tại cửa hàng trước khi quyết định.",
              },
            ].map((f, i) => (
              <div key={i} style={faqItem}>
                <h3 style={faqQ}>{f.q}</h3>
                <p style={faqA}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

/* ---------- STYLES ---------- */

const pageBg = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #eef2f3, #dfe9f3)",
};

const container = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 1rem",
};

/* Header */
const headerWrap = {
  textAlign: "center",
  padding: "4rem 0 2rem 0",
};

const headerTitle = {
  fontSize: "3rem",
  fontWeight: "700",
  color: "#102a43",
};

const headerDesc = {
  fontSize: "1.2rem",
  color: "#334e68",
  lineHeight: 1.6,
  marginTop: "10px",
};

/* Layout grid */
const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "3rem",
  marginBottom: "4rem",
};

/* Cards */
const leftCard = {
  background: "rgba(255, 255, 255, 0.85)",
  backdropFilter: "blur(10px)",
  padding: "2rem",
  borderRadius: "20px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
};

const rightCard = { ...leftCard };

/* Titles */
const title = {
  fontSize: "2rem",
  fontWeight: 700,
  color: "#102a43",
  marginBottom: "2rem",
};

/* Contact item */
const contactItem = {
  display: "flex",
  gap: "1rem",
  marginBottom: "1.8rem",
  padding: "1rem",
  background: "#f1f5f9",
  borderRadius: "12px",
};

const icon = {
  width: "48px",
  height: "48px",
  borderRadius: "12px",
  background: "#102a43",
  color: "white",
  fontSize: "1.5rem",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: 700,
};

const itemTitle = {
  fontSize: "1.1rem",
  fontWeight: 600,
  color: "#102a43",
  marginBottom: "0.4rem",
};

const itemText = {
  color: "#334e68",
  lineHeight: 1.5,
  whiteSpace: "pre-line",
};

/* Map */
const map = { marginTop: "1.5rem" };

const mapPlaceholder = {
  height: "220px",
  borderRadius: "15px",
  background: "#d9e2ec",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: 700,
  color: "#486581",
};

/* Form */
const form = { display: "flex", flexDirection: "column", gap: "1.5rem" };
const row = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" };
const group = { display: "flex", flexDirection: "column" };

const label = {
  marginBottom: "6px",
  fontWeight: 600,
  color: "#102a43",
};

const input = {
  padding: "12px 14px",
  borderRadius: "10px",
  border: "1px solid #cbd5e0",
  fontSize: "1rem",
  transition: "0.2s",
};

const textarea = { ...input, resize: "vertical" };

/* Button */
const button = {
  marginTop: "10px",
  padding: "14px 18px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg, #1e3c72, #2a5298)",
  color: "white",
  fontSize: "1.1rem",
  fontWeight: 700,
  cursor: "pointer",
  transition: "0.3s",
};

const buttonHover = {
  transform: "translateY(-3px)",
  boxShadow: "0 8px 20px rgba(30,60,114,0.4)",
};

/* FAQ */
const faqCard = { ...leftCard, marginBottom: "4rem" };

const faqGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
  gap: "1.5rem",
};

const faqItem = {
  background: "#f1f5f9",
  padding: "1.5rem",
  borderLeft: "5px solid #1e3c72",
  borderRadius: "10px",
};

const faqQ = {
  fontSize: "1.2rem",
  fontWeight: 600,
  color: "#102a43",
  marginBottom: "0.8rem",
};

const faqA = {
  color: "#486581",
  lineHeight: 1.6,
};

export default Contact;
