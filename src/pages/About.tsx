import React from "react";

const About: React.FC = () => {
  return (
    <div style={pageWrapper}>
      {/* --- HERO SECTION --- */}
      <section style={heroSection}>
        <div style={heroOverlay}></div>
        <div style={heroContent}>
          <h1 style={heroTitle}>Về Chúng Tôi</h1>
          <p style={heroSubtitle}>
            Badminton Pro – Nơi hội tụ tinh hoa dành cho những tay vợt đam mê và
            chuyên nghiệp
          </p>
        </div>
      </section>

      <div style={container}>
        {/* --- MISSION SECTION --- */}
        <section style={section}>
          <div style={twoColGrid}>
            <div style={textBlock}>
              <h2 style={sectionTitle}>Sứ Mệnh Của Chúng Tôi</h2>
              <p style={paragraph}>
                Với hơn 10 năm kinh nghiệm trong lĩnh vực cung cấp dụng cụ cầu
                lông, Badminton Pro cam kết mang đến cho khách hàng những sản
                phẩm chất lượng cao, chính hãng từ các thương hiệu hàng đầu thế
                giới.
              </p>
              <p style={paragraph}>
                Chúng tôi không chỉ bán vợt cầu lông, mà còn đồng hành cùng sự
                phát triển của cộng đồng cầu lông Việt Nam, góp phần nâng cao
                chất lượng và hiệu suất thi đấu của các vận động viên.
              </p>
            </div>

            <div style={imageCard}>
              <img
                src="https://cdn.shopvnb.com/img/1920x640/uploads/slider_danh_muc/banner-vot_1764008872.webp"
                alt="Badminton Mission"
                style={imageStyle}
              />
            </div>
          </div>
        </section>

        {/* --- VALUES SECTION --- */}
        <section style={valueSection}>
          <h2 style={sectionTitleCenter}>Giá Trị Cốt Lõi</h2>

          <div style={valueGrid}>
            {values.map((item, index) => (
              <div key={index} style={valueCard}>
                <img src={item.img} alt={item.title} style={valueImg} />
                <h3 style={valueTitle}>{item.title}</h3>
                <p style={valueDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- TEAM SECTION --- */}
        <section style={section}>
          <h2 style={sectionTitleCenter}>Đội Ngũ Chuyên Gia</h2>

          <div style={teamGrid}>
            {team.map((member, index) => (
              <div style={teamCard} key={index}>
                <img src={member.img} alt={member.name} style={teamAvatar} />
                <h3 style={teamName}>{member.name}</h3>
                <p style={teamRole}>{member.role}</p>
                <p style={teamBio}>{member.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- STATS SECTION --- */}
        <section style={statsSection}>
          <div style={statsGrid}>
            {stats.map((item, index) => (
              <div style={statCard} key={index}>
                <h3 style={statNumber}>{item.number}</h3>
                <p style={statLabel}>{item.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

/* ---------------------------------------
   DATA — VALUES ĐÃ CHUYỂN SANG HÌNH
------------------------------------------*/

const values = [
  {
    img: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
    title: "Chất Lượng",
    desc: "100% sản phẩm chính hãng từ thương hiệu uy tín.",
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/992/992651.png",
    title: "Chuyên Nghiệp",
    desc: "Đội ngũ tư vấn am hiểu kỹ thuật sâu.",
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/1029/1029183.png",
    title: "Tận Tâm",
    desc: "Luôn lắng nghe – thấu hiểu nhu cầu khách hàng.",
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/1828/1828640.png",
    title: "Bảo Hành",
    desc: "Chính sách bảo hành lên đến 12 tháng.",
  },
];

const team = [
  {
    name: "Nguyễn Văn A",
    role: "Chuyên gia kỹ thuật",
    desc: "Cựu vận động viên đội tuyển quốc gia với 15 năm kinh nghiệm.",
    img: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
  },
  {
    name: "Trần Thị B",
    role: "Chuyên gia tư vấn",
    desc: "Chuyên gia phân tích sản phẩm với bằng cấp quốc tế.",
    img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
  },
  {
    name: "Lê Văn C",
    role: "Kỹ thuật viên",
    desc: "Chuyên gia bảo trì và sửa chữa vợt chuyên nghiệp.",
    img: "https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg",
  },
];

const stats = [
  { number: "10+", label: "Năm Kinh Nghiệm" },
  { number: "5000+", label: "Khách Hàng" },
  { number: "100+", label: "Sản Phẩm" },
  { number: "98%", label: "Hài Lòng" },
];

/* ---------------------------------------
   STYLES – Full modern UI
------------------------------------------*/

const pageWrapper: React.CSSProperties = {
  fontFamily: "Inter, sans-serif",
  background: "#f4f7fb",
  color: "#333",
};

/* HERO */
const heroSection: React.CSSProperties = {
  position: "relative",
  height: "60vh",
  backgroundImage:
    "url('https://images.pexels.com/photos/5739111/pexels-photo-5739111.jpeg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const heroOverlay: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.55)",
};

const heroContent: React.CSSProperties = {
  position: "relative",
  textAlign: "center",
  color: "white",
  padding: "1rem 2rem",
};

const heroTitle: React.CSSProperties = {
  fontSize: "3.5rem",
  fontWeight: 800,
  textShadow: "0 4px 20px rgba(0,0,0,0.5)",
};

const heroSubtitle: React.CSSProperties = {
  fontSize: "1.3rem",
  marginTop: "1rem",
  opacity: 0.9,
  maxWidth: "700px",
  margin: "1rem auto 0",
};

/* CONTAINER */
const container: React.CSSProperties = {
  width: "1200px",
  maxWidth: "95%",
  margin: "0 auto",
};

/* SECTIONS */
const section: React.CSSProperties = {
  padding: "4rem 0",
};

const sectionTitle: React.CSSProperties = {
  fontSize: "2.5rem",
  fontWeight: 700,
  marginBottom: "1.5rem",
};

const sectionTitleCenter: React.CSSProperties = {
  ...sectionTitle,
  textAlign: "center",
};

/* TEXT */
const paragraph: React.CSSProperties = {
  fontSize: "1.1rem",
  lineHeight: 1.7,
  color: "#555",
  marginBottom: "1rem",
};

const textBlock: React.CSSProperties = {
  paddingRight: "2rem",
};

/* IMAGE GROUP */
const twoColGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  alignItems: "center",
  gap: "3rem",
};

const imageCard: React.CSSProperties = {
  borderRadius: "20px",
  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
};

const imageStyle: React.CSSProperties = {
  width: "100%",
  height: "350px",
  objectFit: "cover",
};

/* CORE VALUES */
const valueSection: React.CSSProperties = {
  padding: "4rem 2rem",
  background: "white",
  borderRadius: "25px",
  boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
};

const valueGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "2rem",
  marginTop: "2rem",
};

const valueCard: React.CSSProperties = {
  background: "#f8faff",
  padding: "2rem",
  borderRadius: "20px",
  textAlign: "center",
  transition: "0.3s",
  cursor: "pointer",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
};

const valueImg: React.CSSProperties = {
  width: "85px",
  height: "85px",
  objectFit: "contain",
  marginBottom: "1rem",
};

const valueTitle: React.CSSProperties = {
  fontWeight: 700,
  marginTop: "1rem",
};

const valueDesc: React.CSSProperties = {
  marginTop: "0.5rem",
  lineHeight: 1.6,
};

/* TEAM */
const teamGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
  gap: "2rem",
};

const teamCard: React.CSSProperties = {
  background: "white",
  padding: "2rem",
  borderRadius: "20px",
  textAlign: "center",
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
};

const teamAvatar: React.CSSProperties = {
  width: "120px",
  height: "120px",
  borderRadius: "50%",
  objectFit: "cover",
  marginBottom: "1rem",
};

const teamName: React.CSSProperties = { fontSize: "1.3rem", fontWeight: 700 };
const teamRole: React.CSSProperties = { color: "#1e3c72", fontWeight: 600 };
const teamBio: React.CSSProperties = { color: "#555", marginTop: "0.5rem" };

/* STATS */
const statsSection: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e3c72, #2a5298)",
  color: "white",
  padding: "4rem 2rem",
  borderRadius: "25px",
  marginTop: "4rem",
};

const statsGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  textAlign: "center",
  gap: "2rem",
};

const statCard: React.CSSProperties = {};
const statNumber: React.CSSProperties = { fontSize: "3rem", fontWeight: 800 };
const statLabel: React.CSSProperties = { opacity: 0.9, marginTop: "0.5rem" };

export default About;
